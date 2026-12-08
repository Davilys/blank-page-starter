import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

// Marketing Intelligence — varredura de conversões para a Meta (CAPI).
// Encontra leads com status='convertido' que ainda não tiveram o evento
// Purchase enviado e envia um por um, com deduplicação por
// event_id = lead_<id>_converted.
// NUNCA edita handleConvert (Leads.tsx) nem nenhum outro fluxo do CRM:
// o disparo é por botão na aba Marketing Intelligence (ou cron externo).
// Idempotência: só linhas com status='sent' em meta_conversion_events
// bloqueiam reenvio; linhas 'failed' voltam para a fila no próximo scan.
// Cada envio bem-sucedido também grava uma linha em
// marketing_conversions, para acender o ConversionsTracker da aba.

const GRAPH_VERSION = "v27.0";
const GRAPH_BASE = `https://graph.facebook.com/${GRAPH_VERSION}`;
const MAX_PER_SCAN = 25;

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

async function sha256Hash(value: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(value.trim().toLowerCase());
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
}

function normalizePhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length >= 10 && digits.length <= 11 && !digits.startsWith("55")) {
    return `55${digits}`;
  }
  return digits;
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const metaToken =
      Deno.env.get("META_CAPI_TOKEN") || Deno.env.get("META_ACCESS_TOKEN");
    const envPixelId = Deno.env.get("META_PIXEL_ID");
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    let metaPixelId = envPixelId || null;
    if (!metaPixelId) {
      const { data: config } = await supabase
        .from("marketing_config")
        .select("meta_pixel_id")
        .limit(1)
        .maybeSingle();
      metaPixelId = config?.meta_pixel_id || null;
    }

    let action = "scan";
    let testEventCode: string | undefined;
    try {
      const body = await req.clone().json();
      if (body?.action) action = body.action;
      if (body?.test_event_code) testEventCode = body.test_event_code;
    } catch {
      // sem corpo JSON: assume scan
    }

    // Quantos convertidos ainda aguardam envio?
    const { count: convertedTotal } = await supabase
      .from("leads")
      .select("id", { count: "exact", head: true })
      .eq("status", "convertido");
    const { count: sentTotal } = await supabase
      .from("meta_conversion_events")
      .select("id", { count: "exact", head: true })
      .eq("status", "sent");
    const { count: failedTotal } = await supabase
      .from("meta_conversion_events")
      .select("id", { count: "exact", head: true })
      .eq("status", "failed");

    if (action === "status") {
      return json({
        configured: !!(metaToken && metaPixelId),
        has_token: !!metaToken,
        has_pixel: !!metaPixelId,
        converted_total: convertedTotal || 0,
        sent: sentTotal || 0,
        failed: failedTotal || 0,
        pending: Math.max(
          0,
          (convertedTotal || 0) - (sentTotal || 0)
        ),
      });
    }

    if (!metaToken || !metaPixelId) {
      return json(
        {
          error:
            "Token da Meta ou Pixel ID não configurados. Configure META_CAPI_TOKEN (ou META_ACCESS_TOKEN) e META_PIXEL_ID como secrets no Supabase, ou preencha o Pixel na aba Config.",
          configured: false,
        },
        400
      );
    }

    // Leads convertidos (mais recentes primeiro)
    const { data: convertedLeads, error: leadsError } = await supabase
      .from("leads")
      .select("id, full_name, email, phone, estimated_value, converted_at, converted_to_client_id, created_at")
      .eq("status", "convertido")
      .order("converted_at", { ascending: false })
      .limit(50);
    if (leadsError) throw new Error(`Erro ao buscar leads: ${leadsError.message}`);

    // Eventos já enviados (só 'sent' bloqueia reenvio)
    const { data: sentEvents } = await supabase
      .from("meta_conversion_events")
      .select("lead_id")
      .eq("status", "sent");
    const sentLeadIds = new Set((sentEvents || []).map((e: any) => e.lead_id));

    const pending = (convertedLeads || [])
      .filter((l: any) => !sentLeadIds.has(l.id))
      .slice(0, MAX_PER_SCAN);

    const results: any[] = [];
    let sent = 0;
    let failed = 0;

    for (const lead of pending) {
      const eventId = `lead_${lead.id}_converted`;
      const eventTime = lead.converted_at
        ? Math.floor(new Date(lead.converted_at).getTime() / 1000)
        : Math.floor(Date.now() / 1000);

      // Atribuição do lead (UTM / fbclid / campanha), se existir
      const { data: attribution } = await supabase
        .from("marketing_attribution")
        .select("utm_source, utm_medium, utm_campaign, utm_content, utm_term, fbclid, meta_campaign_id, meta_ad_id")
        .eq("lead_id", lead.id)
        .maybeSingle();

      // Valor: estimado do lead, ou valor do contrato do cliente convertido
      let value: number | null = lead.estimated_value ?? null;
      if (value === null && lead.converted_to_client_id) {
        const { data: profile } = await supabase
          .from("profiles")
          .select("contract_value")
          .eq("id", lead.converted_to_client_id)
          .maybeSingle();
        value = profile?.contract_value ?? null;
      }

      const userData: Record<string, string> = {};
      if (lead.email) userData.em = await sha256Hash(lead.email);
      if (lead.phone) userData.ph = await sha256Hash(normalizePhone(lead.phone));
      userData.external_id = lead.id;
      if (attribution?.fbclid && lead.created_at) {
        // fbc = fb.<subdomain-index>.<creation-time>.<fbclid>
        const createdTs = Math.floor(
          new Date(lead.created_at).getTime() / 1000
        );
        userData.fbc = `fb.1.${createdTs}.${attribution.fbclid}`;
      }

      const eventData = {
        data: [
          {
            event_name: "Purchase",
            event_time: eventTime,
            action_source: "system_generated",
            event_id: eventId,
            event_source_url: "https://webmarcas.net/",
            user_data: userData,
            custom_data: {
              ...(value !== null && value !== undefined
                ? { value, currency: "BRL" }
                : {}),
            },
          },
        ],
        ...(testEventCode ? { test_event_code: testEventCode } : {}),
      };

      let metaResponse = "";
      let ok = false;
      try {
        const metaRes = await fetch(
          `${GRAPH_BASE}/${metaPixelId}/events?access_token=${metaToken}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(eventData),
          }
        );
        const result = await metaRes.json();
        if (result.error) {
          metaResponse = `Meta error: ${result.error.message}`;
          console.error("CAPI error:", lead.id, result.error);
        } else {
          ok = true;
          metaResponse = result.fbtrace_id
            ? `fbtrace_id: ${result.fbtrace_id}`
            : `events_received: ${result.events_received}`;
        }
      } catch (e) {
        metaResponse = `fetch error: ${(e as Error).message}`;
      }

      // Log idempotente (upsert por event_id)
      await supabase.from("meta_conversion_events").upsert(
        {
          lead_id: lead.id,
          event_name: "Purchase",
          event_id: eventId,
          sent_at: ok ? new Date().toISOString() : null,
          meta_response: metaResponse.slice(0, 500),
          status: ok ? "sent" : "failed",
          updated_at: new Date().toISOString(),
        },
        { onConflict: "event_id" }
      );

      if (ok) {
        sent++;
        // Acende o ConversionsTracker: grava também em marketing_conversions
        const { data: existing } = await supabase
          .from("marketing_conversions")
          .select("id")
          .eq("lead_id", lead.id)
          .eq("event_name", "Purchase")
          .maybeSingle();
        if (!existing) {
          // Resolve campanha/anúncio internos pelos IDs da Meta, se houver
          let campaignId: string | null = null;
          let adId: string | null = null;
          if (attribution?.meta_campaign_id) {
            const { data: camp } = await supabase
              .from("marketing_campaigns")
              .select("id")
              .eq("meta_campaign_id", attribution.meta_campaign_id)
              .maybeSingle();
            campaignId = camp?.id || null;
          }
          if (attribution?.meta_ad_id) {
            const { data: ad } = await supabase
              .from("marketing_ads")
              .select("id")
              .eq("meta_ad_id", attribution.meta_ad_id)
              .maybeSingle();
            adId = ad?.id || null;
          }
          await supabase.from("marketing_conversions").insert({
            lead_id: lead.id,
            client_id: lead.converted_to_client_id,
            campaign_id: campaignId,
            ad_id: adId,
            event_name: "Purchase",
            event_value: value,
            utm_source: attribution?.utm_source || null,
            utm_medium: attribution?.utm_medium || null,
            utm_campaign: attribution?.utm_campaign || null,
            utm_content: attribution?.utm_content || null,
            utm_term: attribution?.utm_term || null,
            fbclid: attribution?.fbclid || null,
            attribution_model: "last_click",
            platform: "meta",
          });
        }
      } else {
        failed++;
      }

      results.push({
        lead_id: lead.id,
        name: lead.full_name,
        event_id: eventId,
        status: ok ? "sent" : "failed",
        detail: metaResponse.slice(0, 200),
      });
    }

    return json({
      success: true,
      scanned: pending.length,
      sent,
      failed,
      pending_remaining: Math.max(
        0,
        (convertedTotal || 0) - (sentTotal || 0) - sent
      ),
      results,
    });
  } catch (error) {
    console.error("CAPI scan error:", error);
    return json({ error: error.message }, 500);
  }
});
