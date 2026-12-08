import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

// Marketing Intelligence — sincronização Meta Ads (leitura)
// Conta: WebRegistro99 (act_390447185978015) — Business WebMarcas 1
// Lê campanhas, anúncios e insights diários da Marketing API e alimenta
// as tabelas marketing_campaigns / marketing_ads / marketing_ad_performance.
// Receita NÃO vem da Meta: o front soma invoices com status='paid' no CRM.

const GRAPH_VERSION = "v27.0";
const GRAPH_BASE = `https://graph.facebook.com/${GRAPH_VERSION}`;
const DATE_PRESET = "last_30d";

// Tipos de ação da Meta que contam como lead gerado. A campanha DV-CADS
// otimiza para o evento de pixel (Lead), que a Meta reporta como
// offsite_conversion.fb_pixel_lead — e não como "lead" simples.
const LEAD_ACTION_TYPES = ["lead", "offsite_conversion.fb_pixel_lead"];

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

function countLeads(actions: any[] | undefined): number {
  if (!actions) return 0;
  return actions
    .filter((a) => LEAD_ACTION_TYPES.includes(a.action_type))
    .reduce((sum, a) => sum + (parseInt(a.value, 10) || 0), 0);
}

async function fetchAll(url: string, maxPages = 5): Promise<any[]> {
  const all: any[] = [];
  let next: string | null = url;
  let pages = 0;
  while (next && pages < maxPages) {
    const res = await fetch(next);
    const data = await res.json();
    if (data.error) {
      throw new Error(`Meta API: ${data.error.message} (code ${data.error.code})`);
    }
    all.push(...(data.data || []));
    next = data.paging?.next || null;
    pages++;
  }
  return all;
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const metaAccessToken = Deno.env.get("META_ACCESS_TOKEN");
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Config salva na aba Config (marketing_config): meta_business_id é o
    // ID da conta de anúncios (act_<id>), meta_pixel_id é o Pixel.
    const { data: config } = await supabase
      .from("marketing_config")
      .select("*")
      .limit(1)
      .maybeSingle();

    const hasToken = !!metaAccessToken;
    const hasConfig = !!config?.meta_business_id;
    const configured = hasToken && hasConfig;

    // Ação "status": devolve o estado da conexão sem chamar a Meta.
    // O front usa isso para mostrar o banner de "não configurado".
    let action = "sync";
    try {
      const body = await req.clone().json();
      if (body?.action) action = body.action;
    } catch {
      // sem corpo JSON: assume sync (compatível com a chamada antiga)
    }

    if (action === "status") {
      return json({
        configured,
        has_token: hasToken,
        has_config: hasConfig,
        pixel_id: config?.meta_pixel_id || null,
        ad_account_id: config?.meta_business_id || null,
        last_sync: config?.last_sync || null,
      });
    }

    if (!metaAccessToken) {
      return json(
        {
          error:
            "META_ACCESS_TOKEN não configurado. Crie o token (usuário de sistema, permissão ads_read) e configure como secret no Supabase.",
          configured: false,
        },
        400
      );
    }

    if (!config?.meta_business_id) {
      return json(
        {
          error:
            "Meta Ad Account ID não configurado. Preencha na aba Config (Marketing Intelligence).",
          configured: false,
        },
        400
      );
    }

    const accountId = config.meta_business_id;
    const tokenParam = `access_token=${metaAccessToken}`;

    // 1) Campanhas da conta
    const campaigns = await fetchAll(
      `${GRAPH_BASE}/act_${accountId}/campaigns?fields=id,name,status&limit=200&${tokenParam}`
    );

    // 2) Insights diários por campanha (últimos 30 dias)
    const campaignInsights = await fetchAll(
      `${GRAPH_BASE}/act_${accountId}/insights?fields=campaign_id,spend,impressions,clicks,actions&action_breakdowns=action_type&time_increment=1&breakdowns=campaign_id&date_preset=${DATE_PRESET}&limit=500&${tokenParam}`
    );

    // 3) Anúncios da conta
    const ads = await fetchAll(
      `${GRAPH_BASE}/act_${accountId}/ads?fields=id,name,adset_id,campaign_id,status&limit=500&${tokenParam}`
    );

    // 4) Insights diários por anúncio (últimos 30 dias)
    const adInsights = await fetchAll(
      `${GRAPH_BASE}/act_${accountId}/insights?fields=ad_id,spend,impressions,clicks,actions&action_breakdowns=action_type&time_increment=1&breakdowns=ad_id&date_preset=${DATE_PRESET}&limit=500&${tokenParam}`
    );

    // Agrega insights diários por campanha
    type Totals = {
      spend: number;
      impressions: number;
      clicks: number;
      leads: number;
    };
    const campaignTotals = new Map<string, Totals>();
    for (const row of campaignInsights) {
      const id = row.campaign_id as string;
      if (!id) continue;
      const t = campaignTotals.get(id) || {
        spend: 0,
        impressions: 0,
        clicks: 0,
        leads: 0,
      };
      t.spend += parseFloat(row.spend || "0");
      t.impressions += parseInt(row.impressions || "0", 10);
      t.clicks += parseInt(row.clicks || "0", 10);
      t.leads += countLeads(row.actions);
      campaignTotals.set(id, t);
    }

    // Upsert de campanhas + mapa meta_campaign_id -> id interno
    const campaignIdMap = new Map<string, string>();
    let syncedCampaigns = 0;
    for (const campaign of campaigns) {
      const t = campaignTotals.get(campaign.id) || {
        spend: 0,
        impressions: 0,
        clicks: 0,
        leads: 0,
      };
      const cpl = t.leads > 0 ? t.spend / t.leads : 0;
      const ctr = t.impressions > 0 ? (t.clicks / t.impressions) * 100 : 0;
      const cpc = t.clicks > 0 ? t.spend / t.clicks : 0;
      const cpm = t.impressions > 0 ? (t.spend / t.impressions) * 1000 : 0;

      const { data: upserted, error } = await supabase
        .from("marketing_campaigns")
        .upsert(
          {
            meta_campaign_id: campaign.id,
            campaign_name: campaign.name,
            status: campaign.status?.toLowerCase() || "unknown",
            spend: Math.round(t.spend * 100) / 100,
            impressions: t.impressions,
            clicks: t.clicks,
            leads_count: t.leads,
            conversions: t.leads,
            cpl: Math.round(cpl * 100) / 100,
            ctr: Math.round(ctr * 100) / 100,
            cpc: Math.round(cpc * 100) / 100,
            cpm: Math.round(cpm * 100) / 100,
            synced_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          },
          { onConflict: "meta_campaign_id" }
        )
        .select("id")
        .single();
      if (error) {
        console.error("Upsert campaign error:", campaign.id, error.message);
        continue;
      }
      if (upserted) campaignIdMap.set(campaign.id, upserted.id);
      syncedCampaigns++;
    }

    // Upsert de anúncios + mapa meta_ad_id -> id interno
    const adIdMap = new Map<string, string>();
    let syncedAds = 0;
    for (const ad of ads) {
      const internalCampaignId = campaignIdMap.get(ad.campaign_id) || null;
      const { data: upserted, error } = await supabase
        .from("marketing_ads")
        .upsert(
          {
            meta_ad_id: ad.id,
            meta_adset_id: ad.adset_id || null,
            campaign_id: internalCampaignId,
            ad_name: ad.name,
            status: ad.status?.toLowerCase() || "unknown",
            updated_at: new Date().toISOString(),
          },
          { onConflict: "meta_ad_id" }
        )
        .select("id")
        .single();
      if (error) {
        console.error("Upsert ad error:", ad.id, error.message);
        continue;
      }
      if (upserted) adIdMap.set(ad.id, upserted.id);
      syncedAds++;
    }

    // Insights diários por anúncio -> marketing_ad_performance
    // (também agrega os totais do anúncio para marketing_ads)
    const adTotals = new Map<string, Totals>();
    let dailyRows = 0;
    for (const row of adInsights) {
      const metaAdId = row.ad_id as string;
      const internalAdId = adIdMap.get(metaAdId);
      const date = row.date_start as string;
      if (!internalAdId || !date) continue;
      const spend = parseFloat(row.spend || "0");
      const impressions = parseInt(row.impressions || "0", 10);
      const clicks = parseInt(row.clicks || "0", 10);
      const leads = countLeads(row.actions);
      const ctr = impressions > 0 ? (clicks / impressions) * 100 : 0;
      const cpc = clicks > 0 ? spend / clicks : 0;
      const cpm = impressions > 0 ? (spend / impressions) * 1000 : 0;

      const t = adTotals.get(metaAdId) || {
        spend: 0,
        impressions: 0,
        clicks: 0,
        leads: 0,
      };
      t.spend += spend;
      t.impressions += impressions;
      t.clicks += clicks;
      t.leads += leads;
      adTotals.set(metaAdId, t);

      const { error } = await supabase.from("marketing_ad_performance").upsert(
        {
          ad_id: internalAdId,
          campaign_id: campaignIdMap.get(
            ads.find((a: any) => a.id === metaAdId)?.campaign_id
          ) || null,
          platform: "meta",
          date,
          spend: Math.round(spend * 100) / 100,
          impressions,
          clicks,
          leads_count: leads,
          conversions: leads,
          ctr: Math.round(ctr * 100) / 100,
          cpc: Math.round(cpc * 100) / 100,
          cpm: Math.round(cpm * 100) / 100,
        },
        { onConflict: "ad_id,date" }
      );
      if (error) {
        console.error("Upsert ad performance error:", metaAdId, date, error.message);
        continue;
      }
      dailyRows++;
    }

    // Totais do anúncio em marketing_ads
    for (const [metaAdId, t] of adTotals) {
      const internalAdId = adIdMap.get(metaAdId);
      if (!internalAdId) continue;
      const cpl = t.leads > 0 ? t.spend / t.leads : 0;
      await supabase
        .from("marketing_ads")
        .update({
          spend: Math.round(t.spend * 100) / 100,
          impressions: t.impressions,
          clicks: t.clicks,
          leads_count: t.leads,
          conversions: t.leads,
          cpl: Math.round(cpl * 100) / 100,
          updated_at: new Date().toISOString(),
        })
        .eq("id", internalAdId);
    }

    const totalSpend = [...campaignTotals.values()].reduce(
      (s, t) => s + t.spend,
      0
    );
    const totalLeads = [...campaignTotals.values()].reduce(
      (s, t) => s + t.leads,
      0
    );

    // Update last sync
    await supabase
      .from("marketing_config")
      .update({
        last_sync: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      })
      .eq("id", config.id);

    return json({
      success: true,
      synced: syncedCampaigns,
      campaigns: syncedCampaigns,
      ads: syncedAds,
      daily_rows: dailyRows,
      total_spend: Math.round(totalSpend * 100) / 100,
      total_leads: totalLeads,
    });
  } catch (error) {
    console.error("Sync error:", error);
    return json({ error: error.message }, 500);
  }
});
