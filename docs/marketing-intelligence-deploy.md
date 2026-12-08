# Marketing Intelligence — Deploy (aba /admin/marketing)

> Escopo: SÓ a aba Marketing Intelligence e suas Edge Functions. Nada fora
> da aba é alterado por estas mudanças.

## O que mudou

- `supabase/functions/sync-meta-campaigns/index.ts` — Graph API v19.0 → **v27.0**;
  conta leads de `lead` **e** `offsite_conversion.fb_pixel_lead`; sincroniza
  anúncios e insights diários por anúncio (`marketing_ad_performance`); ação
  `status` para o front saber se está configurado.
- `supabase/functions/send-meta-conversion/index.ts` — Graph API v27.0;
  `action_source: "system_generated"`; aceita `event_id`, `external_id`,
  `fbp`/`fbc`, `event_time`, `test_event_code`; token prefere
  `META_CAPI_TOKEN` com fallback para `META_ACCESS_TOKEN`; pixel do secret
  `META_PIXEL_ID` ou da `marketing_config`.
- `supabase/functions/meta-capi-scan/index.ts` — **nova**: varredura de leads
  `status='convertido'` sem envio → evento `Purchase` à Meta, idempotente
  por `event_id = lead_<id>_converted`; grava em `meta_conversion_events`
  e em `marketing_conversions`. Disparo pelo botão "Enviar conversões
  pendentes" na aba Análise → Pixel Event Tracking.
- `supabase/migrations/20261208120000_create_meta_conversion_events.sql` —
  **nova, aditiva**: tabela de log/idempotência (RLS só admin).
- `supabase/config.toml` — entrada `[functions.meta-capi-scan]`
  (`verify_jwt = false`, igual às outras funções da aba).
- `src/components/admin/marketing/MarketingOverview.tsx` — Receita Total =
  soma de `invoices` com `status='paid'` (a Meta não conhece a receita);
  banner de "Integração Meta Ads não configurada".
- `src/components/admin/marketing/MetaAdsConfig.tsx` — pré-preenche Pixel
  `257440690498371` e conta `390447185978015` quando não há config salva;
  instruções incluem `META_CAPI_TOKEN`.
- `src/components/admin/marketing/PixelEventTracking.tsx` — botão de varredura
  de conversões + texto honesto (nada é enviado automaticamente na conversão).

## Publicar o front (VPS — quem opera o servidor)

No diretório servido pelo nginx de `webmarcas.net`:

```bash
git pull origin main
npm install
npm run build   # vite build; o dist gerado é o que o nginx serve
```

## Publicar o backend (Supabase — projeto scpbqsvwojhbxihyqbdz)

```bash
supabase db push
supabase functions deploy sync-meta-campaigns send-meta-conversion meta-capi-scan
```

## Secrets (painel do Supabase → Edge Functions → Secrets — NUNCA no código)

| Secret | Como obter (só o Davilys, no painel da Meta) |
|---|---|
| `META_ACCESS_TOKEN` | Business "WebMarcas 1" → System Users → usuário com acesso à conta WebRegistro99 (`390447185978015`), permissão `ads_read` |
| `META_CAPI_TOKEN` | Gerenciador de Eventos → pixel `257440690498371` → API de Conversões → gerar token (se não houver, `META_ACCESS_TOKEN` é usado) |
| `META_PIXEL_ID` | `257440690498371` (ou preencha na aba Config do CRM) |

## Testar depois do deploy

1. Na aba Config: salvar Pixel + conta, clicar "Sincronizar Campanhas" e
   conferir gasto/leads contra o Ads Manager.
2. Na aba Análise → Pixel Event Tracking: clicar "Enviar conversões
   pendentes" e conferir o evento no Test Events do Gerenciador de Eventos
   e as linhas em `meta_conversion_events` / `marketing_conversions`.
3. Sem tokens, a aba mostra o banner "Integração Meta Ads não
   configurada" — comportamento esperado, não erro.

## Rollback

Remover a rota `/admin/marketing` e o item de menu desliga a aba; as
tabelas/funções novas ficam inertes. Backup do código original (main
`f9972e2`): branch `backup/marketing-intelligence-2026-12-08-f9972e2`.
