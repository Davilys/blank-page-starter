import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version',
};

// ─── Types ────────────────────────────────────────────────────────────────────

interface NotificationPayload {
  event_type: string;
  channels?: Array<'crm' | 'sms' | 'whatsapp' | 'email'>;
  recipient?: {
    nome?: string;
    email?: string;
    phone?: string;
    user_id?: string;
  };
  user_id?: string;
  custom_message?: string;
  custom_html?: string;
  custom_subject?: string;
  data?: {
    link?: string;
    valor?: string;
    marca?: string;
    mensagem_custom?: string;
    titulo?: string;
  };
  metadata?: Record<string, unknown>;
}

interface ChannelResult {
  success: boolean;
  response?: string;
  error?: string;
  attempts: number;
  skipped?: boolean;
  skip_reason?: string;
}

// ─── Message Builder ──────────────────────────────────────────────────────────

function buildMessage(event_type: string, data: NotificationPayload['data'], nome: string, customMessage?: string): string {
  // Priority: custom_message > data.mensagem_custom > template
  if (customMessage) return customMessage;
  if (data?.mensagem_custom) return data.mensagem_custom;

  const marca = data?.marca || 'sua marca';
  const link  = data?.link  || '';
  const valor = data?.valor ? `R$ ${data.valor}` : '';

  const map: Record<string, string> = {
    formulario_preenchido : `WebMarcas: Olá ${nome}, recebemos seu formulário para o registro de ${marca}. Em breve entraremos em contato!`,
    link_assinatura_gerado: `WebMarcas: Olá ${nome}, seu contrato para ${marca} está pronto para assinatura. Acesse: ${link}`,
    contrato_assinado     : `WebMarcas: Parabéns ${nome}! Seu contrato para ${marca} foi assinado com sucesso.`,
    cobranca_gerada       : `WebMarcas: Olá ${nome}, nova cobrança de ${valor} gerada para ${marca}. Acesse: ${link}`,
    fatura_vencida        : `WebMarcas: Atenção ${nome}! Sua fatura de ${valor} para ${marca} está vencida. Regularize em: ${link || 'webmarcas.net'}`,
    pagamento_confirmado  : `WebMarcas: Olá ${nome}, confirmamos o pagamento de ${valor} para ${marca}. Obrigado!`,
    manual                : `WebMarcas: ${customMessage || data?.mensagem_custom || 'Você tem uma nova notificação.'}`,
  };

  return map[event_type] ?? `WebMarcas: Olá ${nome}, você tem uma nova notificação.`;
}

function getTitulo(event_type: string, data?: NotificationPayload['data']): string {
  if (data?.titulo) return data.titulo;
  const map: Record<string, string> = {
    formulario_preenchido : 'Formulário recebido',
    link_assinatura_gerado: 'Contrato pronto para assinatura',
    contrato_assinado     : 'Contrato assinado com sucesso',
    cobranca_gerada       : 'Nova cobrança gerada',
    fatura_vencida        : 'Fatura vencida',
    pagamento_confirmado  : 'Pagamento confirmado',
    manual                : 'Nova notificação',
  };
  return map[event_type] ?? 'Nova notificação';
}

function getNotifType(event_type: string): string {
  const map: Record<string, string> = {
    formulario_preenchido : 'info',
    link_assinatura_gerado: 'info',
    contrato_assinado     : 'success',
    cobranca_gerada       : 'warning',
    fatura_vencida        : 'error',
    pagamento_confirmado  : 'success',
    manual                : 'info',
  };
  return map[event_type] ?? 'info';
}

// ─── Retry Wrapper ─────────────────────────────────────────────────────────────

async function withRetry(
  fn: () => Promise<{ success: boolean; response?: string; error?: string }>,
  maxAttempts = 3
): Promise<ChannelResult> {
  let last: { success: boolean; response?: string; error?: string } = { success: false, error: 'No attempts' };
  for (let i = 1; i <= maxAttempts; i++) {
    last = await fn();
    if (last.success) return { ...last, attempts: i };
    if (i < maxAttempts) await new Promise(r => setTimeout(r, 1000 * i));
  }
  return { ...last, attempts: maxAttempts };
}

// ─── Link Extractor ───────────────────────────────────────────────────────────

const URL_REGEX = /https?:\/\/[^\s]+/g;

function extractLinks(text: string): { cleanText: string; links: string[] } {
  const links = text.match(URL_REGEX) || [];
  const cleanText = text.replace(URL_REGEX, '').replace(/\s+/g, ' ').trim();
  return { cleanText, links };
}

// ─── AI SMS Summarizer ────────────────────────────────────────────────────────

async function summarizeForSMS(message: string): Promise<string> {
  if (message.length <= 160) return message;

  const { cleanText, links } = extractLinks(message);
  const linkSpace = links.reduce((acc, l) => acc + l.length + 1, 0);
  const targetLen = Math.max(60, 155 - linkSpace);

  try {
    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    if (!LOVABLE_API_KEY) throw new Error('LOVABLE_API_KEY não configurada');

    const res = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash-lite',
        messages: [
          {
            role: 'system',
            content: `Você é um compressor de SMS profissional. Resuma a mensagem em no máximo ${targetLen} caracteres.
REGRAS OBRIGATÓRIAS:
- Mantenha sempre "WebMarcas:" no início
- Preserve o nome do destinatário
- Preserve valores monetários (R$)
- Preserve nomes de marcas/produtos
- Não use abreviações que dificultem entendimento
- Não adicione comentários, apenas o texto resumido
- Responda SOMENTE o texto resumido, sem aspas`,
          },
          { role: 'user', content: cleanText },
        ],
        max_tokens: 80,
        temperature: 0.2,
      }),
    });

    if (!res.ok) throw new Error(`AI gateway HTTP ${res.status}`);

    const json = await res.json();
    const summary = (json.choices?.[0]?.message?.content as string | undefined)?.trim() || '';

    if (!summary) throw new Error('resposta vazia da IA');

    const final = links.length > 0 ? `${summary} ${links.join(' ')}` : summary;
    console.log(`[sms-ai] Resumo aplicado: ${message.length} → ${final.length} chars`);
    return final.substring(0, 160);

  } catch (err) {
    console.warn('[sms-ai] Resumo falhou, usando fallback manual:', err);
    if (links.length > 0) {
      const link = links[0];
      const spaceForLink = 160 - link.length - 1;
      return `${cleanText.substring(0, spaceForLink)} ${link}`;
    }
    return message.substring(0, 160);
  }
}

// ─── SMS via Zenvia ───────────────────────────────────────────────────────────

async function sendSMS(
  settings: Record<string, unknown>,
  phone: string,
  message: string
): Promise<{ success: boolean; response?: string; error?: string }> {
  if (!settings.enabled) return { success: false, error: 'SMS desativado' };
  
  const apiKey = (settings.api_key as string) || '';
  if (!apiKey) return { success: false, error: 'API Key Zenvia não configurada' };
  if (!phone)  return { success: false, error: 'Telefone não informado' };

  const normalized = phone.replace(/\D/g, '').replace(/^0+/, '');
  const finalPhone  = normalized.startsWith('55') ? normalized : `55${normalized}`;
  const body = {
    from: { type: 'CHANNEL', number: (settings.sender_name as string) || 'WebMarcas' },
    to:   { type: 'SMS',     number: finalPhone },
    contents: [{ type: 'text', text: message.substring(0, 160) }],
  };

  try {
    const res = await fetch('https://api.zenvia.com/v2/channels/sms/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-API-TOKEN': apiKey },
      body: JSON.stringify(body),
    });
    const text = await res.text();
    return res.ok
      ? { success: true, response: text }
      : { success: false, error: `Zenvia HTTP ${res.status}: ${text}` };
  } catch (err: unknown) {
    return { success: false, error: (err as Error)?.message ?? 'Erro ao enviar SMS' };
  }
}

// ─── WhatsApp media for the dedicated FINANCEIRO service route ────────────────

interface BotConversaAttachment {
  url: string;
  filename: string;
}

async function sendServiceAgentAttachments(
  apiKey: string,
  phone: string,
  attachments: BotConversaAttachment[],
): Promise<{ success: boolean; response?: string; error?: string; attempts: number }> {
  if (attachments.length === 0) return { success: true, response: 'Sem anexos', attempts: 0 };
  if (!apiKey.trim()) return { success: false, error: 'Chave API da companhia FINANCEIRO não configurada; nenhum fluxo foi iniciado.', attempts: 0 };

  const digits = String(phone || '').replace(/\D/g, '').replace(/^0/, '');
  const finalPhone = digits.startsWith('55') ? digits : `55${digits}`;
  if (digits.length < 10) return { success: false, error: 'Telefone inválido para envio de anexos.', attempts: 0 };

  for (const attachment of attachments) {
    try {
      const fileUrl = new URL(attachment.url);
      if (fileUrl.protocol !== 'https:' || fileUrl.search || fileUrl.hash ||
          !/\.(pdf|png|jpe?g|mp4|mp3|ogg)$/i.test(fileUrl.pathname)) {
        return { success: false, error: `Anexo inválido para o BotConversa: ${attachment.filename}. A URL pública precisa terminar na extensão do arquivo.`, attempts: 0 };
      }
    } catch {
      return { success: false, error: `URL inválida no anexo: ${attachment.filename}.`, attempts: 0 };
    }
  }

  const base = 'https://backend.botconversa.com.br/api/v1/webhook';
  const headers = { 'Content-Type': 'application/json', 'API-KEY': apiKey };
  let lookupResponse: Response;
  try {
    lookupResponse = await fetch(`${base}/subscriber/get_by_phone/${finalPhone}/`, { method: 'GET', headers });
  } catch (error) {
    return { success: false, error: `Falha ao localizar contato na FINANCEIRO: ${(error as Error).message}`, attempts: 1 };
  }
  const lookupText = await lookupResponse.text();
  if (!lookupResponse.ok) {
    return { success: false, error: `Não foi possível localizar o contato na FINANCEIRO (HTTP ${lookupResponse.status}); nenhum arquivo ou fluxo foi enviado. ${lookupText.slice(0, 400)}`, attempts: 1 };
  }

  let subscriber: any;
  try { subscriber = JSON.parse(lookupText); }
  catch { return { success: false, error: 'Resposta inválida ao localizar o contato FINANCEIRO.', attempts: 1 }; }
  const subscriberId = subscriber?.id ?? subscriber?.data?.id ?? subscriber?.subscriber?.id ?? subscriber?.data?.subscriber?.id;
  if (!subscriberId) return { success: false, error: 'O contato não retornou um ID válido na companhia FINANCEIRO; nenhum arquivo ou fluxo foi enviado.', attempts: 1 };

  let accepted = 0;
  for (const attachment of attachments) {
    try {
      const response = await fetch(`${base}/subscriber/${encodeURIComponent(String(subscriberId))}/send_message/`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ type: 'file', value: attachment.url }),
      });
      const responseText = await response.text();
      if (!response.ok) {
        return { success: false, error: `BotConversa recusou o arquivo ${attachment.filename} (HTTP ${response.status}). O fluxo não será iniciado. ${responseText.slice(0, 400)}`, response: JSON.stringify({ accepted_files: accepted }), attempts: 1 };
      }
      accepted++;
      // Preserve order in the recipient's conversation before the greeting flow begins.
      await new Promise(resolve => setTimeout(resolve, 2000));
    } catch (error) {
      return { success: false, error: `Falha ao enviar ${attachment.filename}; o fluxo não será iniciado. ${(error as Error).message}`, response: JSON.stringify({ accepted_files: accepted }), attempts: 1 };
    }
  }

  return { success: true, response: JSON.stringify({ accepted_files: accepted, delivery: 'accepted_by_botconversa_api' }), attempts: 1 };
}

// ─── WhatsApp via BotConversa ─────────────────────────────────────────────────

const BC_API = 'https://backend.botconversa.com.br/api/v1/webhook';
async function bc(path: string, apiKey: string, init: RequestInit = {}) {
  const r = await fetch(`${BC_API}${path}`, { ...init, headers: { 'API-KEY': apiKey, 'Content-Type': 'application/json' } });
  const t = await r.text();
  if (!r.ok) throw new Error(`BotConversa API HTTP ${r.status}: ${t.slice(0, 200)}`);
  return t ? JSON.parse(t) : {};
}
async function sendViaBotConversaApi(apiKey: string, phone: string, nome: string, message: string) {
  try {
    let sub: any = null;
    try { sub = await bc(`/subscriber/get_by_phone/${encodeURIComponent(phone)}/`, apiKey); } catch (_) { sub = null; }
    if (!sub?.id) {
      const parts = (nome || 'Cliente').trim().split(/\s+/);
      sub = await bc('/subscriber/', apiKey, { method: 'POST', body: JSON.stringify({ phone, first_name: parts[0], last_name: parts.slice(1).join(' ') || '-' }) });
    }
    if (!sub?.id) return { success: false, error: 'Contato não encontrado/criado no BotConversa' };
    const res = await bc(`/subscriber/${sub.id}/send_message/`, apiKey, { method: 'POST', body: JSON.stringify({ type: 'text', value: message }) });
    return { success: true, response: JSON.stringify({ via: 'api', subscriber: sub.id, res }) };
  } catch (e) {
    return { success: false, error: (e as Error).message };
  }
}

async function sendWhatsApp(
  settings: Record<string, unknown>,
  phone: string,
  nome: string,
  message: string,
  extraData: Record<string, string>,
  webhookOverride?: string
): Promise<{ success: boolean; response?: string; error?: string }> {
  if (!settings.enabled) return { success: false, error: 'WhatsApp desativado' };

  const webhookUrl = (webhookOverride && webhookOverride.trim())
    || (settings.webhook_url as string) || '';
  if (!webhookUrl) return { success: false, error: 'URL do Webhook BotConversa não configurada' };
  if (!phone)      return { success: false, error: 'Telefone não informado' };

  let normalized = phone.replace(/\D/g, '').replace(/^0+/, '');
  if (normalized.startsWith('55') && normalized.length >= 12) normalized = normalized.slice(2);
  // DDD acima de 31 com 8 dígitos locais: cliente esqueceu o 9 → acrescenta.
  if (normalized.length === 10 && Number(normalized.slice(0, 2)) > 31) {
    normalized = `${normalized.slice(0, 2)}9${normalized.slice(2)}`;
  }
  const finalPhone = `55${normalized}`;
  if (finalPhone.length < 12 || finalPhone.length > 13) {
    return { success: false, error: `Telefone inválido (${phone}) — corrija o cadastro do cliente` };
  }

  // Financeiro (webhook 17504 da empresa FINANCEIRO 8572): NÃO usar a API direta
  // do BotConversa (send_message) — verificado em 28/10/2026 que a API aceita e
  // registra sucesso, mas as mensagens não são entregues (sem chat ou tick único,
  // em 5+ clientes), enquanto o caminho webhook→fluxo entrega ✓✓. O envio segue
  // pelo webhook do fluxo na empresa FINANCEIRO (número financeiro), igual ao
  // mecanismo do pré-vencimento na empresa ATENDIMENTO.
  // A função sendViaBotConversaApi permanece disponível para diagnóstico, mas não
  // é mais usada no fluxo de envio.
  const apiKey = Deno.env.get('BOTCONVERSA_FINANCEIRO_API_KEY') || '';
  void apiKey;

  const payload = { telefone: finalPhone, nome: nome || 'Cliente', mensagem: message, ...extraData };
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  const authToken = (settings.auth_token as string) || '';
  if (authToken) headers['Authorization'] = `Bearer ${authToken}`;

  try {
    const res = await fetch(webhookUrl, { method: 'POST', headers, body: JSON.stringify(payload) });
    const text = await res.text();
    return res.ok
      ? { success: true, response: text }
      : { success: false, error: `BotConversa HTTP ${res.status}: ${text}` };
  } catch (err: unknown) {
    return { success: false, error: (err as Error)?.message ?? 'Erro ao enviar WhatsApp' };
  }
}

// ─── Log Dispatch ─────────────────────────────────────────────────────────────

async function logDispatch(
  supabase: ReturnType<typeof createClient>,
  event_type: string,
  channel: string,
  status: 'sent' | 'failed',
  payload: Record<string, unknown>,
  recipient_phone?: string,
  recipient_email?: string,
  recipient_user_id?: string,
  error_message?: string,
  response_body?: string,
  attempts = 1,
) {
  try {
    await supabase.from('notification_dispatch_logs').insert({
      event_type, channel, status, payload,
      recipient_phone:   recipient_phone   || null,
      recipient_email:   recipient_email   || null,
      recipient_user_id: recipient_user_id || null,
      error_message:     error_message     || null,
      response_body:     response_body     || null,
      attempts,
    });
  } catch (e) {
    console.error('[log-dispatch] Error logging:', e);
  }
}

// ─── Main Handler ─────────────────────────────────────────────────────────────

const handler = async (req: Request): Promise<Response> => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: corsHeaders });

  try {
    const payload: NotificationPayload = await req.json();
    const { event_type, data } = payload;
    // Normalize channels: ensure valid set (crm/sms/whatsapp/email)
    const rawChannels = payload.channels || ['crm', 'sms', 'whatsapp'];
    const channels = rawChannels.filter(c => ['crm', 'sms', 'whatsapp', 'email'].includes(c)) as Array<'crm' | 'sms' | 'whatsapp' | 'email'>;

    if (!event_type) {
      return new Response(JSON.stringify({ error: 'event_type é obrigatório' }), {
        status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const supabaseUrl        = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase           = createClient(supabaseUrl, supabaseServiceKey);

    const isServiceAgentEvent = (payload.metadata as any)?.botconversa_route === 'service_agent_financeiro' || event_type === 'service_agent_test';
    if (isServiceAgentEvent) {
      // This privileged CRM action must not be callable with a public/anonymous key.
      const token = req.headers.get('Authorization')?.match(/^Bearer\s+(.+)$/i)?.[1];
      if (!token) {
        return new Response(JSON.stringify({ error: 'Autenticação do CRM obrigatória.' }), {
          status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      const { data: authData, error: authError } = await supabase.auth.getUser(token);
      if (authError || !authData?.user) {
        return new Response(JSON.stringify({ error: 'Sessão do CRM inválida ou expirada.' }), {
          status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      const { data: isAdmin, error: roleError } = await supabase.rpc('has_role', {
        _user_id: authData.user.id, _role: 'admin',
      });
      if (roleError || isAdmin !== true) {
        return new Response(JSON.stringify({ error: 'Acesso administrativo obrigatório para enviar serviços.' }), {
          status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
    }

    // ── Load channel settings ──────────────────────────────────────────────────
    const [smsRow, botRow, serviceAgentBotRow] = await Promise.all([
      supabase.from('system_settings').select('value').eq('key', 'sms_provider').maybeSingle(),
      supabase.from('system_settings').select('value').eq('key', 'botconversa').maybeSingle(),
      supabase.from('system_settings').select('value').eq('key', 'botconversa_service_agent').maybeSingle(),
    ]);

    const smsSettings = (smsRow.data?.value as Record<string, unknown>) ?? { enabled: false };
    const botSettings = (botRow.data?.value as Record<string, unknown>) ?? { enabled: false };
    const serviceAgentBotSettings = (serviceAgentBotRow.data?.value as Record<string, unknown>) ?? { enabled: false, company_id: '8572' };
    const whatsappSettings = isServiceAgentEvent ? serviceAgentBotSettings : botSettings;

    // ── Resolve recipient ──────────────────────────────────────────────────────
    // Support multiple payload shapes:
    // 1. { recipient: { nome, phone, email, user_id } }
    // 2. { user_id: "..." } (top-level)
    // 3. Both combined
    const incomingRecipient = payload.recipient || {};
    const userId = incomingRecipient.user_id || payload.user_id;
    
    let resolvedNome  = incomingRecipient.nome  || '';
    let resolvedPhone = incomingRecipient.phone || '';
    let resolvedEmail = incomingRecipient.email || '';
    let resolvedUserId = userId || '';

    // If we have a user_id but missing name/phone, fetch from profiles
    if (userId && (!resolvedNome || !resolvedPhone)) {
      const { data: profile } = await supabase
        .from('profiles').select('phone, full_name, email').eq('id', userId).maybeSingle();
      if (profile) {
        if (!resolvedNome)  resolvedNome  = profile.full_name || 'Cliente';
        if (!resolvedPhone) resolvedPhone = profile.phone || '';
        if (!resolvedEmail) resolvedEmail = profile.email || '';
      }
    }

    if (!resolvedNome) resolvedNome = 'Cliente';

    // ── Build message ──────────────────────────────────────────────────────────
    const safeData = data || {};
    const message = buildMessage(event_type, safeData, resolvedNome, payload.custom_message);
    const results: Record<string, ChannelResult> = {};
    const rawPayload = payload as unknown as Record<string, unknown>;

    console.log(`[multichannel] Processing event=${event_type}, channels=${channels.join(',')}, user=${resolvedUserId}, phone=${resolvedPhone || 'N/A'}`);

    // ── CRM ───────────────────────────────────────────────────────────────────
    if (channels.includes('crm')) {
      if (resolvedUserId) {
        try {
          const titulo = getTitulo(event_type, safeData);
          const { error } = await supabase.from('notifications').insert({
            user_id: resolvedUserId,
            title: titulo,
            message,
            type: getNotifType(event_type),
            read: false,
            link: safeData.link || null,
          });
          const status = error ? 'failed' : 'sent';
          results.crm = { success: !error, error: error?.message, attempts: 1 };
          await logDispatch(supabase, event_type, 'crm', status, rawPayload,
            undefined, resolvedEmail, resolvedUserId, error?.message);
        } catch (e: unknown) {
          results.crm = { success: false, error: (e as Error).message, attempts: 1 };
          await logDispatch(supabase, event_type, 'crm', 'failed', rawPayload,
            undefined, resolvedEmail, resolvedUserId, (e as Error).message);
        }
      } else {
        results.crm = { success: false, error: 'user_id não fornecido', attempts: 0, skipped: true, skip_reason: 'sem user_id' };
      }
    }

    // ── SMS ───────────────────────────────────────────────────────────────────
    if (channels.includes('sms')) {
      if (!resolvedPhone) {
        results.sms = { success: false, error: 'Telefone não informado', attempts: 0, skipped: true, skip_reason: 'sem phone' };
        await logDispatch(supabase, event_type, 'sms', 'failed', rawPayload,
          undefined, resolvedEmail, resolvedUserId, 'Telefone não informado', undefined, 0);
      } else {
        const smsMessage = await summarizeForSMS(message);
        const smsSummarized = smsMessage !== message;
        const smsResult = await withRetry(() => sendSMS(smsSettings, resolvedPhone, smsMessage));
        results.sms = { ...smsResult, ...(smsSummarized ? { summarized: true, original_length: message.length, sms_length: smsMessage.length } as any : {}) };
        await logDispatch(supabase, event_type, 'sms',
          smsResult.success ? 'sent' : 'failed',
          { ...rawPayload, sms_message_summarized: smsSummarized, sms_final_message: smsMessage },
          resolvedPhone, resolvedEmail, resolvedUserId,
          smsResult.error, smsResult.response, smsResult.attempts);
      }
    }

    // ── WhatsApp (BotConversa) ────────────────────────────────────────────────
    if (channels.includes('whatsapp')) {
      if (!resolvedPhone) {
        results.whatsapp = { success: false, error: 'Telefone não informado', attempts: 0, skipped: true, skip_reason: 'sem phone' };
        await logDispatch(supabase, event_type, 'whatsapp', 'failed', rawPayload,
          undefined, resolvedEmail, resolvedUserId, 'Telefone não informado', undefined, 0);
      } else {
        const extra: Record<string, string> = {
          tipo_notificacao: event_type,
          ...(safeData.link  ? { link:  safeData.link  } : {}),
          ...(safeData.marca ? { marca: safeData.marca } : {}),
          ...(safeData.valor ? { valor: safeData.valor } : {}),
        };
        // Service-agent events are routed exclusively to BotConversa company 8572 (FINANCEIRO).
        // All other event types continue to use the existing company webhook unchanged.
        const serviceMetadata = (payload.metadata as any) || {};
        const processContext = (serviceMetadata.process_context || {}) as Record<string, any>;
        const processRow = (processContext.processo || {}) as Record<string, unknown>;
        const publicationRow = (processContext.publicacao_inpi || {}) as Record<string, unknown>;
        const invoiceRows = Array.isArray(processContext.faturas_deste_processo)
          ? processContext.faturas_deste_processo
          : [];
        const asText = (value: unknown) => value == null ? '' : String(value);
        const processSummary = [
          processContext.etapa_selecionada,
          processRow.status,
          processRow.pipeline_stage,
          processContext.marca || processRow.brand_name,
          processContext.numero_processo || processRow.process_number,
          publicationRow.tipo_publicacao || publicationRow.status,
          publicationRow.data_publicacao_rpi || publicationRow.data_decisao,
          publicationRow.proximo_prazo_critico || publicationRow.prazo_oposicao || processRow.next_step_date,
        ].filter(Boolean).map(asText).join(' | ').slice(0, 1800);
        const rawAttachments = serviceMetadata.whatsapp_attachments;
        const invalidAttachments = rawAttachments != null && (
          !Array.isArray(rawAttachments) || rawAttachments.some((item: any) =>
            !item || typeof item.url !== 'string' || !item.url.trim() ||
            typeof item.filename !== 'string' || !item.filename.trim())
        );
        const requestedAttachments: BotConversaAttachment[] = Array.isArray(rawAttachments) && !invalidAttachments
          ? rawAttachments
          : [];
        const eventContext = isServiceAgentEvent ? {
          event_type,
          company_id: '8572',
          agent_flow: event_type === 'service_agent_test' ? 'integration_test' : 'inpi_process_update',
          conversation_key: `${resolvedUserId || resolvedPhone}:${String(serviceMetadata.process_id || '')}`,
          processo_id: asText(serviceMetadata.process_id),
          processo_marca: asText(processContext.marca || processRow.brand_name),
          processo_numero: asText(processContext.numero_processo || processRow.process_number),
          processo_etapa: asText(processContext.etapa_selecionada || processRow.pipeline_stage || processRow.status || event_type),
          processo_data_pub: asText(publicationRow.data_publicacao_rpi || publicationRow.data_decisao),
          processo_prazo: asText(publicationRow.proximo_prazo_critico || publicationRow.prazo_oposicao || processRow.next_step_date),
          processo_resumo: processSummary,
          faturas_processo: invoiceRows.map((invoice: Record<string, unknown>) => {
            const invoiceDescription = asText(invoice.description || 'Fatura');
            const invoiceAmount = asText(invoice.amount);
            const invoiceStatus = asText(invoice.status);
            const invoiceDueDate = asText(invoice.due_date);
            const invoiceMethod = asText(invoice.payment_method);
            return `${invoiceDescription}: R$ ${invoiceAmount}; status ${invoiceStatus}; vencimento ${invoiceDueDate}; forma ${invoiceMethod}`;
          }).join(' | ').slice(0, 1800),
          process_context: processContext,
          anexos_enviados: requestedAttachments.map((file: BotConversaAttachment) => file.filename).join(', '),
          next_action: event_type === 'service_agent_test' ? '' : 'Explain the actual process update and offer a legal meeting.',
        } : {};
        const selectedWebhook = (whatsappSettings.webhook_url as string) || '';
        const normalizePhone = (value: unknown) => String(value || '').replace(/\D/g, '');
        const savedTestPhone = normalizePhone(serviceAgentBotSettings.test_phone);
        const isAuthorizedServiceTest =
          event_type === 'service_agent_test' &&
          savedTestPhone.length >= 10 &&
          normalizePhone(resolvedPhone) === savedTestPhone &&
          !!selectedWebhook;
        // A dedicated integration test may run while production routing stays disabled,
        // but only to the exact phone saved as the internal test recipient.
        const selectedEnabled = (whatsappSettings.enabled === true || isAuthorizedServiceTest) &&
          (isServiceAgentEvent ? !!selectedWebhook : true);
        // Queue every attached document through the FINANCEIRO API first. Only if all
        // media requests are accepted do we call the webhook that starts the AI flow.
        const attachmentResult: { success: boolean; response?: string; error?: string; attempts: number } =
          !selectedEnabled && isServiceAgentEvent
            ? { success: false, error: 'Rota FINANCEIRO desativada; nenhum anexo nem fluxo foi enviado.', attempts: 0 }
            : isServiceAgentEvent && invalidAttachments
              ? { success: false, error: 'Lista de anexos inválida ou incompleta; nenhum anexo nem fluxo foi enviado.', attempts: 0 }
            : isServiceAgentEvent && requestedAttachments.length > 0
              ? await sendServiceAgentAttachments(Deno.env.get('BOTCONVERSA_FINANCEIRO_API_KEY') || '', resolvedPhone, requestedAttachments)
              : { success: true, attempts: 0 };
        const safeLogPayload = isServiceAgentEvent
          ? {
              ...rawPayload,
              metadata: {
                ...serviceMetadata,
                whatsapp_attachments: requestedAttachments.map((file: BotConversaAttachment) => ({ filename: file.filename })),
              },
            }
          : rawPayload;
        // Preserve existing overrides for unrelated notifications; the service route
        // always uses its dedicated FINANCEIRO webhook.
        const waOverride = isServiceAgentEvent ? undefined : (payload as any).whatsapp_webhook_override;
        const waResult = attachmentResult.success
          // A timeout/5xx may occur after the provider accepted the event. The
          // service webhook has no idempotency contract, so never replay it
          // automatically. Generic notification retry behavior is unchanged.
          ? await withRetry(() => sendWhatsApp({ ...whatsappSettings, enabled: selectedEnabled }, resolvedPhone, resolvedNome, message, { ...extra, ...eventContext } as any, waOverride), isServiceAgentEvent ? 1 : 3)
          : { ...attachmentResult, attempts: attachmentResult.attempts || 1 };
        results.whatsapp = waResult;
        await logDispatch(supabase, event_type, 'whatsapp',
          waResult.success ? 'sent' : 'failed', safeLogPayload,
          resolvedPhone, resolvedEmail, resolvedUserId,
          waResult.error, waResult.response, waResult.attempts);
      }
    }

    // ── EMAIL (via send-email + log em email_logs) ────────────────────────────
    if (channels.includes('email')) {
      if (!resolvedEmail) {
        results.email = { success: false, error: 'E-mail não informado', attempts: 0, skipped: true, skip_reason: 'sem email' };
        await logDispatch(supabase, event_type, 'email', 'failed', rawPayload,
          undefined, undefined, resolvedUserId, 'E-mail não informado', undefined, 0);
      } else {
        const subject = payload.custom_subject || getTitulo(event_type, safeData);
        const htmlBody = payload.custom_html
          ? `<div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;color:#222;line-height:1.6">${payload.custom_html}</div>`
          : `<div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;color:#222;line-height:1.6">${
              message.replace(/\n/g, '<br/>').replace(URL_REGEX, (u) => `<a href="${u}" style="color:#7c3aed;text-decoration:underline">${u}</a>`)
            }</div>`;
        let emailRes: { success: boolean; response?: string; error?: string } = { success: false };
        try {
          const { data: sendData, error: sendErr } = await supabase.functions.invoke('send-email', {
            body: { to: [resolvedEmail], subject, body: message, html: htmlBody },
          });
          if (sendErr) emailRes = { success: false, error: sendErr.message };
          else if ((sendData as any)?.error) emailRes = { success: false, error: (sendData as any).error };
          else emailRes = { success: true, response: JSON.stringify(sendData) };
        } catch (e) {
          emailRes = { success: false, error: (e as Error).message };
        }
        results.email = { ...emailRes, attempts: 1 };
        await logDispatch(supabase, event_type, 'email',
          emailRes.success ? 'sent' : 'failed', rawPayload,
          undefined, resolvedEmail, resolvedUserId,
          emailRes.error, emailRes.response, 1);
        // Registrar também em email_logs para aparecer na aba Enviados
        try {
          await supabase.from('email_logs').insert({
            from_email: 'noreply@webmarcas.net',
            to_email: resolvedEmail,
            subject,
            body: message,
            html_body: htmlBody,
            status: emailRes.success ? 'sent' : 'failed',
            trigger_type: `notification:${event_type}`,
            error_message: emailRes.error || null,
            sent_at: new Date().toISOString(),
          });
        } catch (e) {
          console.error('[email_logs] erro ao registrar:', e);
        }
      }
    }

    console.log(`[multichannel] event=${event_type} phone=${resolvedPhone || 'N/A'}`, JSON.stringify(results));

    return new Response(JSON.stringify({ success: true, event_type, results }), {
      status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (err: unknown) {
    console.error('[multichannel] Fatal error:', err);
    return new Response(JSON.stringify({ error: (err as Error).message }), {
      status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
};

serve(handler);
