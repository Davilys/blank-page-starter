-- Marketing Intelligence: log de conversões enviadas à Meta (CAPI)
-- Tabela nova, aditiva. Nenhuma tabela existente é alterada.
-- Um registro por evento enviado (idempotência por event_id):
-- event_id = lead_<lead_id>_converted. Só status='sent' bloqueia reenvio;
-- linhas 'failed' voltam para a fila no próximo scan (meta-capi-scan).

CREATE TABLE public.meta_conversion_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id UUID,
  event_name TEXT NOT NULL DEFAULT 'Purchase',
  event_id TEXT NOT NULL,
  sent_at TIMESTAMPTZ,
  meta_response TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'sent', 'failed')),
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(event_id)
);

ALTER TABLE public.meta_conversion_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can manage meta_conversion_events" ON public.meta_conversion_events FOR ALL TO authenticated USING (public.has_current_user_role('admin'::app_role));
