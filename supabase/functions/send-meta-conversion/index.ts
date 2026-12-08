import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

// Marketing Intelligence — envio de eventos de conversão para a Meta
// Conversions API (CAPI). Conta: WebRegistro99 / pixel configurado em
// marketing_config (meta_pixel_id) ou no secret META_PIXEL_ID.
// Token: prefere META_CAPI_TOKEN (token da API de Conversões, gerado no
// Gerenciador de Eventos) e usa META_ACCESS_TOKEN como fallback.
// Nunca salve tokens no front: eles vivem como secrets no Supabase.

const GRAPH_VERSION = "v27.0";
const GRAPH_BASE = `https://graph.facebook.com/${GRAPH_VERSION}`;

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

// Normaliza telefone para E.164 brasileiro antes do hash:
// só dígitos; se tiver 10-11 dígitos sem DDI, prefixa 55.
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

    // Pixel: secret tem prioridade; sem ele, usa o salvo na aba Config.
    let metaPixelId = envPixelId || null;
    if (!metaPixelId) {
      const { data: config } = await supabase
        .from("marketing_config")
        .select("meta_pixel_id")
        .limit(1)
        .maybeSingle();
      metaPixelId = config?.meta_pixel_id || null;
    }

    if (!metaToken || !metaPixelId) {
      return json(
        {
          error:
            "Token da Meta ou Pixel ID não configurados. Configure META_CAPI_TOKEN (ou META_ACCESS_TOKEN) e META_PIXEL_ID como secrets no Supabase, ou preencha o Pixel na aba Config.",
        },
        400
      );
    }

    const body = await req.json();
    const {
      event_name,
      email,
      phone,
      value,
      currency = "BRL",
      custom_data = {},
      // Campos de deduplicação / atribuição (opcionais, mas recomendados):
      event_id,
      external_id,
      fbp,
      fbc,
      event_time,
      test_event_code,
      event_source_url,
    } = body;

    if (!event_name) {
      return json({ error: "event_name é obrigatório" }, 400);
    }

    // Build user_data with hashed PII
    const userData: Record<string, string> = {};
    if (email) userData.em = await sha256Hash(email);
    if (phone) userData.ph = await sha256Hash(normalizePhone(phone));
    if (external_id) userData.external_id = String(external_id);
    if (fbp) userData.fbp = fbp;
    if (fbc) userData.fbc = fbc;

    const eventData = {
      data: [
        {
          event_name,
          event_time:
            event_time || Math.floor(Date.now() / 1000),
          // Conversão originada no CRM (não no navegador):
          action_source: "system_generated",
          ...(event_id ? { event_id } : {}),
          ...(event_source_url ? { event_source_url } : {}),
          user_data: userData,
          custom_data: {
            ...custom_data,
            ...(value !== undefined && value !== null
              ? { value, currency }
              : {}),
          },
        },
      ],
      ...(test_event_code ? { test_event_code } : {}),
    };

    const url = `${GRAPH_BASE}/${metaPixelId}/events?access_token=${metaToken}`;

    const metaRes = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(eventData),
    });

    const result = await metaRes.json();

    if (result.error) {
      console.error("Meta Conversions API error:", result.error);
      return json({ error: result.error.message }, 400);
    }

    return json({
      success: true,
      events_received: result.events_received,
      event_id: event_id || null,
      fbtrace_id: result.fbtrace_id || null,
    });
  } catch (error) {
    console.error("Conversion error:", error);
    return json({ error: error.message }, 500);
  }
});
