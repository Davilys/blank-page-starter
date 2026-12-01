export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.4"
  }
  public: {
    Tables: {
      acordo_parcelas: {
        Row: {
          acordo_id: string
          asaas_payment_id: string | null
          compensacao_resposta: Json | null
          compensacao_status: string | null
          created_at: string
          data_vencimento: string
          id: string
          invoice_url: string | null
          link_boleto: string | null
          numero_parcela: number
          status: string
          updated_at: string
          valor_centavos: number
        }
        Insert: {
          acordo_id: string
          asaas_payment_id?: string | null
          compensacao_resposta?: Json | null
          compensacao_status?: string | null
          created_at?: string
          data_vencimento: string
          id?: string
          invoice_url?: string | null
          link_boleto?: string | null
          numero_parcela: number
          status?: string
          updated_at?: string
          valor_centavos: number
        }
        Update: {
          acordo_id?: string
          asaas_payment_id?: string | null
          compensacao_resposta?: Json | null
          compensacao_status?: string | null
          created_at?: string
          data_vencimento?: string
          id?: string
          invoice_url?: string | null
          link_boleto?: string | null
          numero_parcela?: number
          status?: string
          updated_at?: string
          valor_centavos?: number
        }
        Relationships: [
          {
            foreignKeyName: "acordo_parcelas_acordo_id_fkey"
            columns: ["acordo_id"]
            isOneToOne: false
            referencedRelation: "acordos_cliente"
            referencedColumns: ["id"]
          },
        ]
      }
      acordos_cliente: {
        Row: {
          asaas_customer_id: string | null
          asaas_payment_id_original: string | null
          auditoria: Json
          billing_type: string
          bloqueado_por_pendencia: boolean
          cancelamento_em: string | null
          cancelamento_resposta: Json | null
          cancelamento_status: string
          cliente_nome: string | null
          compensacao_resultado: Json | null
          created_at: string
          created_by: string | null
          crm_action_id: string
          enviado_canais: string[] | null
          enviado_em: string | null
          id: string
          invoice_original_id: string | null
          juros_centavos: number
          juros_percentual: number
          num_parcelas: number
          primeira_parcela_data: string
          status: string
          total_centavos: number
          updated_at: string
          user_id: string | null
          valor_original_centavos: number
        }
        Insert: {
          asaas_customer_id?: string | null
          asaas_payment_id_original?: string | null
          auditoria?: Json
          billing_type?: string
          bloqueado_por_pendencia?: boolean
          cancelamento_em?: string | null
          cancelamento_resposta?: Json | null
          cancelamento_status?: string
          cliente_nome?: string | null
          compensacao_resultado?: Json | null
          created_at?: string
          created_by?: string | null
          crm_action_id: string
          enviado_canais?: string[] | null
          enviado_em?: string | null
          id?: string
          invoice_original_id?: string | null
          juros_centavos?: number
          juros_percentual?: number
          num_parcelas: number
          primeira_parcela_data: string
          status?: string
          total_centavos: number
          updated_at?: string
          user_id?: string | null
          valor_original_centavos: number
        }
        Update: {
          asaas_customer_id?: string | null
          asaas_payment_id_original?: string | null
          auditoria?: Json
          billing_type?: string
          bloqueado_por_pendencia?: boolean
          cancelamento_em?: string | null
          cancelamento_resposta?: Json | null
          cancelamento_status?: string
          cliente_nome?: string | null
          compensacao_resultado?: Json | null
          created_at?: string
          created_by?: string | null
          crm_action_id?: string
          enviado_canais?: string[] | null
          enviado_em?: string | null
          id?: string
          invoice_original_id?: string | null
          juros_centavos?: number
          juros_percentual?: number
          num_parcelas?: number
          primeira_parcela_data?: string
          status?: string
          total_centavos?: number
          updated_at?: string
          user_id?: string | null
          valor_original_centavos?: number
        }
        Relationships: [
          {
            foreignKeyName: "acordos_cliente_invoice_original_id_fkey"
            columns: ["invoice_original_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_permissions: {
        Row: {
          can_delete: boolean | null
          can_edit: boolean | null
          can_view: boolean | null
          created_at: string | null
          id: string
          permission_key: string
          updated_at: string | null
          user_id: string
        }
        Insert: {
          can_delete?: boolean | null
          can_edit?: boolean | null
          can_view?: boolean | null
          created_at?: string | null
          id?: string
          permission_key: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          can_delete?: boolean | null
          can_edit?: boolean | null
          can_view?: boolean | null
          created_at?: string | null
          id?: string
          permission_key?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      ai_budget: {
        Row: {
          cap_micros: number
          key: string
          reserved_micros: number
          spent_micros: number
          updated_at: string
        }
        Insert: {
          cap_micros?: number
          key: string
          reserved_micros?: number
          spent_micros?: number
          updated_at?: string
        }
        Update: {
          cap_micros?: number
          key?: string
          reserved_micros?: number
          spent_micros?: number
          updated_at?: string
        }
        Relationships: []
      }
      ai_budget_ledger: {
        Row: {
          actual_micros: number | null
          created_at: string
          evidence: string | null
          key: string
          model: string | null
          request_id: string
          state: string
          tag: string | null
          updated_at: string
          worst_micros: number
        }
        Insert: {
          actual_micros?: number | null
          created_at?: string
          evidence?: string | null
          key: string
          model?: string | null
          request_id: string
          state: string
          tag?: string | null
          updated_at?: string
          worst_micros: number
        }
        Update: {
          actual_micros?: number | null
          created_at?: string
          evidence?: string | null
          key?: string
          model?: string | null
          request_id?: string
          state?: string
          tag?: string | null
          updated_at?: string
          worst_micros?: number
        }
        Relationships: [
          {
            foreignKeyName: "ai_budget_ledger_key_fkey"
            columns: ["key"]
            isOneToOne: false
            referencedRelation: "ai_budget"
            referencedColumns: ["key"]
          },
        ]
      }
      ai_providers: {
        Row: {
          api_key: string | null
          created_at: string
          id: string
          is_active: boolean
          is_fallback: boolean
          model: string
          name: string
          provider_type: string
          updated_at: string
        }
        Insert: {
          api_key?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          is_fallback?: boolean
          model: string
          name: string
          provider_type: string
          updated_at?: string
        }
        Update: {
          api_key?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          is_fallback?: boolean
          model?: string
          name?: string
          provider_type?: string
          updated_at?: string
        }
        Relationships: []
      }
      ai_usage_logs: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          module: string
          provider: string
          response_time_ms: number | null
          success: boolean
          task_type: string | null
          tokens_used: number | null
        }
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          module: string
          provider: string
          response_time_ms?: number | null
          success?: boolean
          task_type?: string | null
          tokens_used?: number | null
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          module?: string
          provider?: string
          response_time_ms?: number | null
          success?: boolean
          task_type?: string | null
          tokens_used?: number | null
        }
        Relationships: []
      }
      annuity_campaigns: {
        Row: {
          amount_cents: number
          contract_reference_date: string | null
          created_at: string
          created_by: string | null
          daily_hour: number
          daily_limit: number
          exercicio: number
          id: string
          last_scan_at: string | null
          period_label: string
          scan_cursor: number
          scan_done: boolean
          scan_stats: Json
          settings: Json
          start_date: string
          status: string
          updated_at: string
        }
        Insert: {
          amount_cents?: number
          contract_reference_date?: string | null
          created_at?: string
          created_by?: string | null
          daily_hour?: number
          daily_limit?: number
          exercicio: number
          id?: string
          last_scan_at?: string | null
          period_label: string
          scan_cursor?: number
          scan_done?: boolean
          scan_stats?: Json
          settings?: Json
          start_date: string
          status?: string
          updated_at?: string
        }
        Update: {
          amount_cents?: number
          contract_reference_date?: string | null
          created_at?: string
          created_by?: string | null
          daily_hour?: number
          daily_limit?: number
          exercicio?: number
          id?: string
          last_scan_at?: string | null
          period_label?: string
          scan_cursor?: number
          scan_done?: boolean
          scan_stats?: Json
          settings?: Json
          start_date?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      annuity_daily_quota: {
        Row: {
          clients_used: number
          day: string
          emails_used: number
          updated_at: string
        }
        Insert: {
          clients_used?: number
          day: string
          emails_used?: number
          updated_at?: string
        }
        Update: {
          clients_used?: number
          day?: string
          emails_used?: number
          updated_at?: string
        }
        Relationships: []
      }
      annuity_events: {
        Row: {
          action: string
          actor: string | null
          campaign_id: string | null
          created_at: string
          detail: Json
          id: string
          item_id: string | null
        }
        Insert: {
          action: string
          actor?: string | null
          campaign_id?: string | null
          created_at?: string
          detail?: Json
          id?: string
          item_id?: string | null
        }
        Update: {
          action?: string
          actor?: string | null
          campaign_id?: string | null
          created_at?: string
          detail?: Json
          id?: string
          item_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "annuity_events_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "annuity_campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "annuity_events_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "annuity_items"
            referencedColumns: ["id"]
          },
        ]
      }
      annuity_items: {
        Row: {
          amount_cents: number
          asaas_payment_id: string | null
          attempts: number
          boleto_url: string | null
          brands: string[]
          campaign_id: string
          client_email: string | null
          client_id: string
          client_name: string | null
          contract_id: string | null
          contract_ref_date: string | null
          created_at: string
          doc_digits: string | null
          due_date: string | null
          eligibility: string
          email_sent_at: string | null
          email_status: string
          emitted_at: string | null
          exercicio: number
          financial_status: string
          generation_status: string
          id: string
          invoice_id: string | null
          is_test: boolean
          last_error: string | null
          lease_until: string | null
          manual_at: string | null
          manual_by: string | null
          reason: string | null
          updated_at: string
        }
        Insert: {
          amount_cents: number
          asaas_payment_id?: string | null
          attempts?: number
          boleto_url?: string | null
          brands?: string[]
          campaign_id: string
          client_email?: string | null
          client_id: string
          client_name?: string | null
          contract_id?: string | null
          contract_ref_date?: string | null
          created_at?: string
          doc_digits?: string | null
          due_date?: string | null
          eligibility?: string
          email_sent_at?: string | null
          email_status?: string
          emitted_at?: string | null
          exercicio: number
          financial_status?: string
          generation_status?: string
          id?: string
          invoice_id?: string | null
          is_test?: boolean
          last_error?: string | null
          lease_until?: string | null
          manual_at?: string | null
          manual_by?: string | null
          reason?: string | null
          updated_at?: string
        }
        Update: {
          amount_cents?: number
          asaas_payment_id?: string | null
          attempts?: number
          boleto_url?: string | null
          brands?: string[]
          campaign_id?: string
          client_email?: string | null
          client_id?: string
          client_name?: string | null
          contract_id?: string | null
          contract_ref_date?: string | null
          created_at?: string
          doc_digits?: string | null
          due_date?: string | null
          eligibility?: string
          email_sent_at?: string | null
          email_status?: string
          emitted_at?: string | null
          exercicio?: number
          financial_status?: string
          generation_status?: string
          id?: string
          invoice_id?: string | null
          is_test?: boolean
          last_error?: string | null
          lease_until?: string | null
          manual_at?: string | null
          manual_by?: string | null
          reason?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "annuity_items_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "annuity_campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      annuity_settings: {
        Row: {
          created_at: string
          data: Json
          id: number
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          created_at?: string
          data?: Json
          id?: number
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          created_at?: string
          data?: Json
          id?: number
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      asaas_full_sync_runs: {
        Row: {
          ambiguidades: Json
          atualizadas: number
          clientes_criados: number
          clientes_processados: number
          clientes_vinculados: number
          cobrancas_encontradas: number
          criadas: number
          cursor_offset: number
          erro: string | null
          etapa: string | null
          executed_by: string | null
          finished_at: string | null
          id: string
          removidas: number
          started_at: string
          status: string
          sync_run_id: string
          total_clientes_asaas: number | null
          ultimo_bloco_aplicado: number
          updated_at: string
        }
        Insert: {
          ambiguidades?: Json
          atualizadas?: number
          clientes_criados?: number
          clientes_processados?: number
          clientes_vinculados?: number
          cobrancas_encontradas?: number
          criadas?: number
          cursor_offset?: number
          erro?: string | null
          etapa?: string | null
          executed_by?: string | null
          finished_at?: string | null
          id?: string
          removidas?: number
          started_at?: string
          status?: string
          sync_run_id?: string
          total_clientes_asaas?: number | null
          ultimo_bloco_aplicado?: number
          updated_at?: string
        }
        Update: {
          ambiguidades?: Json
          atualizadas?: number
          clientes_criados?: number
          clientes_processados?: number
          clientes_vinculados?: number
          cobrancas_encontradas?: number
          criadas?: number
          cursor_offset?: number
          erro?: string | null
          etapa?: string | null
          executed_by?: string | null
          finished_at?: string | null
          id?: string
          removidas?: number
          started_at?: string
          status?: string
          sync_run_id?: string
          total_clientes_asaas?: number | null
          ultimo_bloco_aplicado?: number
          updated_at?: string
        }
        Relationships: []
      }
      asaas_sync_logs: {
        Row: {
          ambiguous_customer_ids: string[]
          client_id: string
          created_at: string
          customer_ids: string[]
          duracao_ms: number | null
          erro: string | null
          executed_by: string | null
          id: string
          incompleta: boolean
          sucesso: boolean
          sync_run_id: string
          totais_antes: Json | null
          totais_depois: Json | null
          total_atualizadas: number
          total_criadas: number
          total_encontradas: number
          total_removidas: number
        }
        Insert: {
          ambiguous_customer_ids?: string[]
          client_id: string
          created_at?: string
          customer_ids?: string[]
          duracao_ms?: number | null
          erro?: string | null
          executed_by?: string | null
          id?: string
          incompleta?: boolean
          sucesso?: boolean
          sync_run_id: string
          totais_antes?: Json | null
          totais_depois?: Json | null
          total_atualizadas?: number
          total_criadas?: number
          total_encontradas?: number
          total_removidas?: number
        }
        Update: {
          ambiguous_customer_ids?: string[]
          client_id?: string
          created_at?: string
          customer_ids?: string[]
          duracao_ms?: number | null
          erro?: string | null
          executed_by?: string | null
          id?: string
          incompleta?: boolean
          sucesso?: boolean
          sync_run_id?: string
          totais_antes?: Json | null
          totais_depois?: Json | null
          total_atualizadas?: number
          total_criadas?: number
          total_encontradas?: number
          total_removidas?: number
        }
        Relationships: []
      }
      award_entries: {
        Row: {
          brand_name: string | null
          brand_quantity: number | null
          client_name: string
          created_at: string | null
          created_by: string | null
          entry_date: string
          entry_type: string
          id: string
          installments_paid: number | null
          observations: string | null
          payment_date: string | null
          payment_form: string | null
          payment_type: string | null
          plan: string
          pub_quantity: number | null
          publication_type: string | null
          responsible_user_id: string
          total_resolved_value: number | null
          updated_at: string | null
        }
        Insert: {
          brand_name?: string | null
          brand_quantity?: number | null
          client_name: string
          created_at?: string | null
          created_by?: string | null
          entry_date?: string
          entry_type: string
          id?: string
          installments_paid?: number | null
          observations?: string | null
          payment_date?: string | null
          payment_form?: string | null
          payment_type?: string | null
          plan?: string
          pub_quantity?: number | null
          publication_type?: string | null
          responsible_user_id: string
          total_resolved_value?: number | null
          updated_at?: string | null
        }
        Update: {
          brand_name?: string | null
          brand_quantity?: number | null
          client_name?: string
          created_at?: string | null
          created_by?: string | null
          entry_date?: string
          entry_type?: string
          id?: string
          installments_paid?: number | null
          observations?: string | null
          payment_date?: string | null
          payment_form?: string | null
          payment_type?: string | null
          plan?: string
          pub_quantity?: number | null
          publication_type?: string | null
          responsible_user_id?: string
          total_resolved_value?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      botconversa_contract_requests: {
        Row: {
          agent_name: string
          attempt_count: number
          completed_at: string | null
          contract_id: string | null
          contract_number: string | null
          created_at: string
          error_code: string | null
          event_id: string
          flow_name: string
          id: string
          process_id: string | null
          signature_token: string | null
          source: string
          status: string
          updated_at: string
          user_id: string | null
        }
        Insert: {
          agent_name: string
          attempt_count?: number
          completed_at?: string | null
          contract_id?: string | null
          contract_number?: string | null
          created_at?: string
          error_code?: string | null
          event_id: string
          flow_name: string
          id?: string
          process_id?: string | null
          signature_token?: string | null
          source?: string
          status?: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          agent_name?: string
          attempt_count?: number
          completed_at?: string | null
          contract_id?: string | null
          contract_number?: string | null
          created_at?: string
          error_code?: string | null
          event_id?: string
          flow_name?: string
          id?: string
          process_id?: string | null
          signature_token?: string | null
          source?: string
          status?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "botconversa_contract_requests_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "botconversa_contract_requests_process_id_fkey"
            columns: ["process_id"]
            isOneToOne: false
            referencedRelation: "brand_processes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "botconversa_contract_requests_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      brand_processes: {
        Row: {
          brand_name: string
          business_area: string | null
          created_at: string | null
          deposit_date: string | null
          expiry_date: string | null
          grant_date: string | null
          id: string
          inpi_protocol: string | null
          ncl_classes: number[] | null
          next_step: string | null
          next_step_date: string | null
          notes: string | null
          perfex_project_id: string | null
          pipeline_stage: string | null
          process_number: string | null
          source_event_id: string | null
          status: string | null
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          brand_name: string
          business_area?: string | null
          created_at?: string | null
          deposit_date?: string | null
          expiry_date?: string | null
          grant_date?: string | null
          id?: string
          inpi_protocol?: string | null
          ncl_classes?: number[] | null
          next_step?: string | null
          next_step_date?: string | null
          notes?: string | null
          perfex_project_id?: string | null
          pipeline_stage?: string | null
          process_number?: string | null
          source_event_id?: string | null
          status?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          brand_name?: string
          business_area?: string | null
          created_at?: string | null
          deposit_date?: string | null
          expiry_date?: string | null
          grant_date?: string | null
          id?: string
          inpi_protocol?: string | null
          ncl_classes?: number[] | null
          next_step?: string | null
          next_step_date?: string | null
          notes?: string | null
          perfex_project_id?: string | null
          pipeline_stage?: string | null
          process_number?: string | null
          source_event_id?: string | null
          status?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "brand_processes_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      call_signals: {
        Row: {
          call_type: string | null
          caller_id: string
          conversation_id: string
          created_at: string
          id: string
          processed: boolean | null
          receiver_id: string | null
          signal_data: Json | null
          signal_type: string
        }
        Insert: {
          call_type?: string | null
          caller_id: string
          conversation_id: string
          created_at?: string
          id?: string
          processed?: boolean | null
          receiver_id?: string | null
          signal_data?: Json | null
          signal_type: string
        }
        Update: {
          call_type?: string | null
          caller_id?: string
          conversation_id?: string
          created_at?: string
          id?: string
          processed?: boolean | null
          receiver_id?: string | null
          signal_data?: Json | null
          signal_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "call_signals_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      channel_notification_templates: {
        Row: {
          channel: string
          created_at: string
          created_by: string | null
          id: string
          is_active: boolean
          message: string
          name: string
          trigger_event: string
          updated_at: string
        }
        Insert: {
          channel: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          message: string
          name: string
          trigger_event: string
          updated_at?: string
        }
        Update: {
          channel?: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          message?: string
          name?: string
          trigger_event?: string
          updated_at?: string
        }
        Relationships: []
      }
      chat_messages: {
        Row: {
          content: string
          created_at: string | null
          id: string
          role: string
          user_id: string | null
        }
        Insert: {
          content: string
          created_at?: string | null
          id?: string
          role: string
          user_id?: string | null
        }
        Update: {
          content?: string
          created_at?: string | null
          id?: string
          role?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "chat_messages_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      client_activities: {
        Row: {
          activity_type: string
          admin_id: string | null
          created_at: string | null
          description: string
          id: string
          metadata: Json | null
          user_id: string
        }
        Insert: {
          activity_type: string
          admin_id?: string | null
          created_at?: string | null
          description: string
          id?: string
          metadata?: Json | null
          user_id: string
        }
        Update: {
          activity_type?: string
          admin_id?: string | null
          created_at?: string | null
          description?: string
          id?: string
          metadata?: Json | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_activities_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      client_appointments: {
        Row: {
          admin_id: string
          completed: boolean | null
          created_at: string | null
          description: string | null
          google_event_id: string | null
          google_meet_link: string | null
          id: string
          scheduled_at: string
          title: string
          user_id: string
        }
        Insert: {
          admin_id: string
          completed?: boolean | null
          created_at?: string | null
          description?: string | null
          google_event_id?: string | null
          google_meet_link?: string | null
          id?: string
          scheduled_at: string
          title: string
          user_id: string
        }
        Update: {
          admin_id?: string
          completed?: boolean | null
          created_at?: string | null
          description?: string | null
          google_event_id?: string | null
          google_meet_link?: string | null
          id?: string
          scheduled_at?: string
          title?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_appointments_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      client_notes: {
        Row: {
          admin_id: string
          content: string
          created_at: string | null
          id: string
          updated_at: string | null
          user_id: string
        }
        Insert: {
          admin_id: string
          content: string
          created_at?: string | null
          id?: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          admin_id?: string
          content?: string
          created_at?: string | null
          id?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_notes_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      client_remarketing_campaigns: {
        Row: {
          body: string | null
          channels: string[] | null
          created_at: string
          created_by: string | null
          id: string
          name: string
          scheduled_at: string | null
          sent_at: string | null
          status: string
          subject: string | null
          target_status: string[] | null
          total_opened: number | null
          total_queued: number | null
          total_sent: number | null
          type: string
        }
        Insert: {
          body?: string | null
          channels?: string[] | null
          created_at?: string
          created_by?: string | null
          id?: string
          name: string
          scheduled_at?: string | null
          sent_at?: string | null
          status?: string
          subject?: string | null
          target_status?: string[] | null
          total_opened?: number | null
          total_queued?: number | null
          total_sent?: number | null
          type?: string
        }
        Update: {
          body?: string | null
          channels?: string[] | null
          created_at?: string
          created_by?: string | null
          id?: string
          name?: string
          scheduled_at?: string | null
          sent_at?: string | null
          status?: string
          subject?: string | null
          target_status?: string[] | null
          total_opened?: number | null
          total_queued?: number | null
          total_sent?: number | null
          type?: string
        }
        Relationships: []
      }
      client_remarketing_queue: {
        Row: {
          body: string | null
          campaign_id: string | null
          channel: string
          client_id: string
          created_at: string
          error_message: string | null
          id: string
          scheduled_for: string
          sent_at: string | null
          status: string
          subject: string | null
        }
        Insert: {
          body?: string | null
          campaign_id?: string | null
          channel?: string
          client_id: string
          created_at?: string
          error_message?: string | null
          id?: string
          scheduled_for?: string
          sent_at?: string | null
          status?: string
          subject?: string | null
        }
        Update: {
          body?: string | null
          campaign_id?: string | null
          channel?: string
          client_id?: string
          created_at?: string
          error_message?: string | null
          id?: string
          scheduled_for?: string
          sent_at?: string | null
          status?: string
          subject?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "client_remarketing_queue_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "client_remarketing_campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_remarketing_queue_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      cobranca_fila: {
        Row: {
          agendado_para: string
          claimed_at: string | null
          created_at: string
          erro: string | null
          id: string
          invoice_id: string
          processado_em: string | null
          resultado: Json | null
          status: string
          tentativas: number
          tipo: string
        }
        Insert: {
          agendado_para?: string
          claimed_at?: string | null
          created_at?: string
          erro?: string | null
          id?: string
          invoice_id: string
          processado_em?: string | null
          resultado?: Json | null
          status?: string
          tentativas?: number
          tipo: string
        }
        Update: {
          agendado_para?: string
          claimed_at?: string | null
          created_at?: string
          erro?: string | null
          id?: string
          invoice_id?: string
          processado_em?: string | null
          resultado?: Json | null
          status?: string
          tentativas?: number
          tipo?: string
        }
        Relationships: [
          {
            foreignKeyName: "cobranca_fila_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
        ]
      }
      cobranca_historico: {
        Row: {
          canais: string[]
          cliente_email: string | null
          cliente_nome: string | null
          cliente_phone: string | null
          created_at: string
          enviada_em: string
          id: string
          invoice_id: string
          message_email_html: string | null
          message_email_subject: string | null
          message_whatsapp: string | null
          metadata: Json | null
          pago_em: string | null
          pago_manual: boolean
          pago_obs: string | null
          proxima_acao_em: string | null
          situacao: string
          status: string
          tipo: string
          updated_at: string
          user_id: string | null
        }
        Insert: {
          canais?: string[]
          cliente_email?: string | null
          cliente_nome?: string | null
          cliente_phone?: string | null
          created_at?: string
          enviada_em?: string
          id?: string
          invoice_id: string
          message_email_html?: string | null
          message_email_subject?: string | null
          message_whatsapp?: string | null
          metadata?: Json | null
          pago_em?: string | null
          pago_manual?: boolean
          pago_obs?: string | null
          proxima_acao_em?: string | null
          situacao?: string
          status?: string
          tipo?: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          canais?: string[]
          cliente_email?: string | null
          cliente_nome?: string | null
          cliente_phone?: string | null
          created_at?: string
          enviada_em?: string
          id?: string
          invoice_id?: string
          message_email_html?: string | null
          message_email_subject?: string | null
          message_whatsapp?: string | null
          metadata?: Json | null
          pago_em?: string | null
          pago_manual?: boolean
          pago_obs?: string | null
          proxima_acao_em?: string | null
          situacao?: string
          status?: string
          tipo?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "cobranca_historico_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
        ]
      }
      cobranca_tratamentos: {
        Row: {
          asaas_customer_id: string | null
          asaas_payment_id_original: string | null
          cancelamento_em: string | null
          cancelamento_resposta: Json | null
          cancelamento_status: string
          cliente_cpf_cnpj: string | null
          cliente_nome: string | null
          cliente_user_id: string | null
          cobranca_original_id: string | null
          created_at: string
          crm_action_id: string
          id: string
          invoice_original_id: string | null
          motivo: string
          negociacao_id: string | null
          nova_cobranca_asaas_id: string | null
          novo_boleto_url: string | null
          novo_valor: number | null
          novo_vencimento: string | null
          novos_boletos_asaas_ids: string[]
          observacao: string | null
          renegociacao_id: string | null
          responsavel_id: string | null
          status_negociacao: string
          tipo_acao: string
          updated_at: string
          valor_original: number | null
          vencimento_original: string | null
        }
        Insert: {
          asaas_customer_id?: string | null
          asaas_payment_id_original?: string | null
          cancelamento_em?: string | null
          cancelamento_resposta?: Json | null
          cancelamento_status?: string
          cliente_cpf_cnpj?: string | null
          cliente_nome?: string | null
          cliente_user_id?: string | null
          cobranca_original_id?: string | null
          created_at?: string
          crm_action_id: string
          id?: string
          invoice_original_id?: string | null
          motivo: string
          negociacao_id?: string | null
          nova_cobranca_asaas_id?: string | null
          novo_boleto_url?: string | null
          novo_valor?: number | null
          novo_vencimento?: string | null
          novos_boletos_asaas_ids?: string[]
          observacao?: string | null
          renegociacao_id?: string | null
          responsavel_id?: string | null
          status_negociacao?: string
          tipo_acao: string
          updated_at?: string
          valor_original?: number | null
          vencimento_original?: string | null
        }
        Update: {
          asaas_customer_id?: string | null
          asaas_payment_id_original?: string | null
          cancelamento_em?: string | null
          cancelamento_resposta?: Json | null
          cancelamento_status?: string
          cliente_cpf_cnpj?: string | null
          cliente_nome?: string | null
          cliente_user_id?: string | null
          cobranca_original_id?: string | null
          created_at?: string
          crm_action_id?: string
          id?: string
          invoice_original_id?: string | null
          motivo?: string
          negociacao_id?: string | null
          nova_cobranca_asaas_id?: string | null
          novo_boleto_url?: string | null
          novo_valor?: number | null
          novo_vencimento?: string | null
          novos_boletos_asaas_ids?: string[]
          observacao?: string | null
          renegociacao_id?: string | null
          responsavel_id?: string | null
          status_negociacao?: string
          tipo_acao?: string
          updated_at?: string
          valor_original?: number | null
          vencimento_original?: string | null
        }
        Relationships: []
      }
      cobrancas_vencidas: {
        Row: {
          asaas_customer_id: string | null
          asaas_payment_id: string
          bucket: string
          cliente_cpf_cnpj: string | null
          cliente_email: string | null
          cliente_nome: string | null
          cobranca_origem_id: string | null
          created_at: string
          crm_action_id: string | null
          data_vencimento: string | null
          descricao: string | null
          dias_atraso: number | null
          id: string
          negociacao_id: string | null
          originado_pelo_crm: boolean
          renegociacao_id: string | null
          status: string
          tratada_em: string | null
          tratada_por: string | null
          updated_at: string
          valor: number
        }
        Insert: {
          asaas_customer_id?: string | null
          asaas_payment_id: string
          bucket?: string
          cliente_cpf_cnpj?: string | null
          cliente_email?: string | null
          cliente_nome?: string | null
          cobranca_origem_id?: string | null
          created_at?: string
          crm_action_id?: string | null
          data_vencimento?: string | null
          descricao?: string | null
          dias_atraso?: number | null
          id?: string
          negociacao_id?: string | null
          originado_pelo_crm?: boolean
          renegociacao_id?: string | null
          status?: string
          tratada_em?: string | null
          tratada_por?: string | null
          updated_at?: string
          valor?: number
        }
        Update: {
          asaas_customer_id?: string | null
          asaas_payment_id?: string
          bucket?: string
          cliente_cpf_cnpj?: string | null
          cliente_email?: string | null
          cliente_nome?: string | null
          cobranca_origem_id?: string | null
          created_at?: string
          crm_action_id?: string | null
          data_vencimento?: string | null
          descricao?: string | null
          dias_atraso?: number | null
          id?: string
          negociacao_id?: string | null
          originado_pelo_crm?: boolean
          renegociacao_id?: string | null
          status?: string
          tratada_em?: string | null
          tratada_por?: string | null
          updated_at?: string
          valor?: number
        }
        Relationships: []
      }
      contract_attachments: {
        Row: {
          contract_id: string
          created_at: string
          file_size: number | null
          file_url: string
          id: string
          mime_type: string | null
          name: string
          uploaded_by: string | null
        }
        Insert: {
          contract_id: string
          created_at?: string
          file_size?: number | null
          file_url: string
          id?: string
          mime_type?: string | null
          name: string
          uploaded_by?: string | null
        }
        Update: {
          contract_id?: string
          created_at?: string
          file_size?: number | null
          file_url?: string
          id?: string
          mime_type?: string | null
          name?: string
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "contract_attachments_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      contract_comments: {
        Row: {
          content: string
          contract_id: string
          created_at: string
          id: string
          user_id: string | null
        }
        Insert: {
          content: string
          contract_id: string
          created_at?: string
          id?: string
          user_id?: string | null
        }
        Update: {
          content?: string
          contract_id?: string
          created_at?: string
          id?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "contract_comments_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      contract_notes: {
        Row: {
          content: string
          contract_id: string
          created_at: string
          created_by: string | null
          id: string
          updated_at: string
        }
        Insert: {
          content: string
          contract_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          updated_at?: string
        }
        Update: {
          content?: string
          contract_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "contract_notes_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      contract_payment_operations: {
        Row: {
          claim_id: string
          contract_id: string
          created_at: string
          response: Json | null
          state: string
          updated_at: string
        }
        Insert: {
          claim_id: string
          contract_id: string
          created_at?: string
          response?: Json | null
          state: string
          updated_at?: string
        }
        Update: {
          claim_id?: string
          contract_id?: string
          created_at?: string
          response?: Json | null
          state?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "contract_payment_operations_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: true
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      contract_renewal_history: {
        Row: {
          contract_id: string
          id: string
          new_end_date: string | null
          new_value: number | null
          notes: string | null
          previous_end_date: string | null
          previous_value: number | null
          renewed_at: string
          renewed_by: string | null
        }
        Insert: {
          contract_id: string
          id?: string
          new_end_date?: string | null
          new_value?: number | null
          notes?: string | null
          previous_end_date?: string | null
          previous_value?: number | null
          renewed_at?: string
          renewed_by?: string | null
        }
        Update: {
          contract_id?: string
          id?: string
          new_end_date?: string | null
          new_value?: number | null
          notes?: string | null
          previous_end_date?: string | null
          previous_value?: number | null
          renewed_at?: string
          renewed_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "contract_renewal_history_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      contract_tasks: {
        Row: {
          assigned_to: string | null
          completed: boolean | null
          completed_at: string | null
          contract_id: string
          created_at: string
          created_by: string | null
          description: string | null
          due_date: string | null
          id: string
          title: string
        }
        Insert: {
          assigned_to?: string | null
          completed?: boolean | null
          completed_at?: string | null
          contract_id: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          due_date?: string | null
          id?: string
          title: string
        }
        Update: {
          assigned_to?: string | null
          completed?: boolean | null
          completed_at?: string | null
          contract_id?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          due_date?: string | null
          id?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "contract_tasks_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      contract_templates: {
        Row: {
          content: string
          contract_type_id: string | null
          created_at: string
          created_by: string | null
          id: string
          is_active: boolean | null
          name: string
          updated_at: string
          variables: Json | null
        }
        Insert: {
          content: string
          contract_type_id?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean | null
          name: string
          updated_at?: string
          variables?: Json | null
        }
        Update: {
          content?: string
          contract_type_id?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
          updated_at?: string
          variables?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "contract_templates_contract_type_id_fkey"
            columns: ["contract_type_id"]
            isOneToOne: false
            referencedRelation: "contract_types"
            referencedColumns: ["id"]
          },
        ]
      }
      contract_types: {
        Row: {
          created_at: string
          description: string | null
          id: string
          name: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          name: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          name?: string
        }
        Relationships: []
      }
      contracts: {
        Row: {
          asaas_payment_id: string | null
          blockchain_hash: string | null
          blockchain_network: string | null
          blockchain_proof: string | null
          blockchain_timestamp: string | null
          blockchain_tx_id: string | null
          client_signature_image: string | null
          contract_html: string | null
          contract_number: string | null
          contract_type: string | null
          contract_type_id: string | null
          contract_value: number | null
          contractor_signature_image: string | null
          created_at: string | null
          created_by: string | null
          custom_due_date: string | null
          description: string | null
          device_info: Json | null
          document_type: string | null
          end_date: string | null
          id: string
          ip_address: string | null
          lead_id: string | null
          manually_paid: boolean
          manually_paid_at: string | null
          manually_paid_by: string | null
          ots_file_url: string | null
          payment_method: string | null
          penalty_value: number | null
          plan_type: string | null
          process_id: string | null
          signatory_cnpj: string | null
          signatory_cpf: string | null
          signatory_name: string | null
          signature_expires_at: string | null
          signature_ip: string | null
          signature_status: string | null
          signature_token: string | null
          signature_user_agent: string | null
          signed_at: string | null
          source_event_id: string | null
          start_date: string | null
          subject: string | null
          suggested_classes: Json | null
          template_id: string | null
          user_agent: string | null
          user_id: string | null
          visible_to_client: boolean | null
        }
        Insert: {
          asaas_payment_id?: string | null
          blockchain_hash?: string | null
          blockchain_network?: string | null
          blockchain_proof?: string | null
          blockchain_timestamp?: string | null
          blockchain_tx_id?: string | null
          client_signature_image?: string | null
          contract_html?: string | null
          contract_number?: string | null
          contract_type?: string | null
          contract_type_id?: string | null
          contract_value?: number | null
          contractor_signature_image?: string | null
          created_at?: string | null
          created_by?: string | null
          custom_due_date?: string | null
          description?: string | null
          device_info?: Json | null
          document_type?: string | null
          end_date?: string | null
          id?: string
          ip_address?: string | null
          lead_id?: string | null
          manually_paid?: boolean
          manually_paid_at?: string | null
          manually_paid_by?: string | null
          ots_file_url?: string | null
          payment_method?: string | null
          penalty_value?: number | null
          plan_type?: string | null
          process_id?: string | null
          signatory_cnpj?: string | null
          signatory_cpf?: string | null
          signatory_name?: string | null
          signature_expires_at?: string | null
          signature_ip?: string | null
          signature_status?: string | null
          signature_token?: string | null
          signature_user_agent?: string | null
          signed_at?: string | null
          source_event_id?: string | null
          start_date?: string | null
          subject?: string | null
          suggested_classes?: Json | null
          template_id?: string | null
          user_agent?: string | null
          user_id?: string | null
          visible_to_client?: boolean | null
        }
        Update: {
          asaas_payment_id?: string | null
          blockchain_hash?: string | null
          blockchain_network?: string | null
          blockchain_proof?: string | null
          blockchain_timestamp?: string | null
          blockchain_tx_id?: string | null
          client_signature_image?: string | null
          contract_html?: string | null
          contract_number?: string | null
          contract_type?: string | null
          contract_type_id?: string | null
          contract_value?: number | null
          contractor_signature_image?: string | null
          created_at?: string | null
          created_by?: string | null
          custom_due_date?: string | null
          description?: string | null
          device_info?: Json | null
          document_type?: string | null
          end_date?: string | null
          id?: string
          ip_address?: string | null
          lead_id?: string | null
          manually_paid?: boolean
          manually_paid_at?: string | null
          manually_paid_by?: string | null
          ots_file_url?: string | null
          payment_method?: string | null
          penalty_value?: number | null
          plan_type?: string | null
          process_id?: string | null
          signatory_cnpj?: string | null
          signatory_cpf?: string | null
          signatory_name?: string | null
          signature_expires_at?: string | null
          signature_ip?: string | null
          signature_status?: string | null
          signature_token?: string | null
          signature_user_agent?: string | null
          signed_at?: string | null
          source_event_id?: string | null
          start_date?: string | null
          subject?: string | null
          suggested_classes?: Json | null
          template_id?: string | null
          user_agent?: string | null
          user_id?: string | null
          visible_to_client?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "contracts_contract_type_id_fkey"
            columns: ["contract_type_id"]
            isOneToOne: false
            referencedRelation: "contract_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contracts_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contracts_process_id_fkey"
            columns: ["process_id"]
            isOneToOne: false
            referencedRelation: "brand_processes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contracts_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "contract_templates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contracts_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      conversation_messages: {
        Row: {
          content: string | null
          conversation_id: string
          created_at: string
          deleted_at: string | null
          edited_at: string | null
          file_mime_type: string | null
          file_name: string | null
          file_size: number | null
          file_url: string | null
          id: string
          is_read: boolean | null
          message_type: string
          read_at: string | null
          reply_to_id: string | null
          sender_id: string | null
        }
        Insert: {
          content?: string | null
          conversation_id: string
          created_at?: string
          deleted_at?: string | null
          edited_at?: string | null
          file_mime_type?: string | null
          file_name?: string | null
          file_size?: number | null
          file_url?: string | null
          id?: string
          is_read?: boolean | null
          message_type?: string
          read_at?: string | null
          reply_to_id?: string | null
          sender_id?: string | null
        }
        Update: {
          content?: string | null
          conversation_id?: string
          created_at?: string
          deleted_at?: string | null
          edited_at?: string | null
          file_mime_type?: string | null
          file_name?: string | null
          file_size?: number | null
          file_url?: string | null
          id?: string
          is_read?: boolean | null
          message_type?: string
          read_at?: string | null
          reply_to_id?: string | null
          sender_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "conversation_messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversation_messages_reply_to_id_fkey"
            columns: ["reply_to_id"]
            isOneToOne: false
            referencedRelation: "conversation_messages"
            referencedColumns: ["id"]
          },
        ]
      }
      conversation_participants: {
        Row: {
          conversation_id: string
          id: string
          is_online: boolean | null
          is_typing: boolean | null
          joined_at: string
          last_read_at: string | null
          role: string
          user_id: string
        }
        Insert: {
          conversation_id: string
          id?: string
          is_online?: boolean | null
          is_typing?: boolean | null
          joined_at?: string
          last_read_at?: string | null
          role?: string
          user_id: string
        }
        Update: {
          conversation_id?: string
          id?: string
          is_online?: boolean | null
          is_typing?: boolean | null
          joined_at?: string
          last_read_at?: string | null
          role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "conversation_participants_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      conversations: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          last_message_at: string | null
          last_message_preview: string | null
          title: string | null
          type: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          last_message_at?: string | null
          last_message_preview?: string | null
          title?: string | null
          type?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          last_message_at?: string | null
          last_message_preview?: string | null
          title?: string | null
          type?: string
          updated_at?: string
        }
        Relationships: []
      }
      documents: {
        Row: {
          contract_id: string | null
          created_at: string | null
          document_type: string | null
          file_size: number | null
          file_url: string
          id: string
          mime_type: string | null
          name: string
          process_id: string | null
          protocol: string | null
          uploaded_by: string | null
          user_id: string | null
        }
        Insert: {
          contract_id?: string | null
          created_at?: string | null
          document_type?: string | null
          file_size?: number | null
          file_url: string
          id?: string
          mime_type?: string | null
          name: string
          process_id?: string | null
          protocol?: string | null
          uploaded_by?: string | null
          user_id?: string | null
        }
        Update: {
          contract_id?: string | null
          created_at?: string | null
          document_type?: string | null
          file_size?: number | null
          file_url?: string
          id?: string
          mime_type?: string | null
          name?: string
          process_id?: string | null
          protocol?: string | null
          uploaded_by?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "documents_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "documents_process_id_fkey"
            columns: ["process_id"]
            isOneToOne: false
            referencedRelation: "brand_processes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "documents_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      email_accounts: {
        Row: {
          assigned_to: string | null
          auto_reply_enabled: boolean
          created_at: string | null
          display_name: string | null
          email_address: string
          id: string
          imap_host: string | null
          imap_port: number | null
          is_default: boolean | null
          provider: string
          smtp_host: string | null
          smtp_password: string | null
          smtp_port: number | null
          smtp_user: string | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          assigned_to?: string | null
          auto_reply_enabled?: boolean
          created_at?: string | null
          display_name?: string | null
          email_address: string
          id?: string
          imap_host?: string | null
          imap_port?: number | null
          is_default?: boolean | null
          provider?: string
          smtp_host?: string | null
          smtp_password?: string | null
          smtp_port?: number | null
          smtp_user?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          assigned_to?: string | null
          auto_reply_enabled?: boolean
          created_at?: string | null
          display_name?: string | null
          email_address?: string
          id?: string
          imap_host?: string | null
          imap_port?: number | null
          is_default?: boolean | null
          provider?: string
          smtp_host?: string | null
          smtp_password?: string | null
          smtp_port?: number | null
          smtp_user?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      email_automations: {
        Row: {
          category: string
          created_at: string
          created_by: string | null
          description: string | null
          id: string
          is_active: boolean
          last_triggered_at: string | null
          name: string
          steps: Json
          success_rate: number
          trigger_count: number
          trigger_event: string | null
          updated_at: string
        }
        Insert: {
          category?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          is_active?: boolean
          last_triggered_at?: string | null
          name: string
          steps?: Json
          success_rate?: number
          trigger_count?: number
          trigger_event?: string | null
          updated_at?: string
        }
        Update: {
          category?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          is_active?: boolean
          last_triggered_at?: string | null
          name?: string
          steps?: Json
          success_rate?: number
          trigger_count?: number
          trigger_event?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      email_inbox: {
        Row: {
          account_id: string | null
          attachments: Json | null
          body_fetched_at: string | null
          body_html: string | null
          body_text: string | null
          created_at: string | null
          folder: string
          from_email: string
          from_name: string | null
          has_attachments: boolean | null
          id: string
          imap_uid: number | null
          in_reply_to: string | null
          is_alias: boolean | null
          is_archived: boolean | null
          is_read: boolean | null
          is_starred: boolean | null
          message_id: string | null
          original_backup: Json | null
          parse_error: string | null
          parse_status: string
          parser_version: number
          raw_source: string | null
          received_at: string | null
          references_ids: string | null
          reprocessed_at: string | null
          snippet: string | null
          subject: string | null
          thread_id: string | null
          to_email: string
          to_name: string | null
        }
        Insert: {
          account_id?: string | null
          attachments?: Json | null
          body_fetched_at?: string | null
          body_html?: string | null
          body_text?: string | null
          created_at?: string | null
          folder?: string
          from_email: string
          from_name?: string | null
          has_attachments?: boolean | null
          id?: string
          imap_uid?: number | null
          in_reply_to?: string | null
          is_alias?: boolean | null
          is_archived?: boolean | null
          is_read?: boolean | null
          is_starred?: boolean | null
          message_id?: string | null
          original_backup?: Json | null
          parse_error?: string | null
          parse_status?: string
          parser_version?: number
          raw_source?: string | null
          received_at?: string | null
          references_ids?: string | null
          reprocessed_at?: string | null
          snippet?: string | null
          subject?: string | null
          thread_id?: string | null
          to_email: string
          to_name?: string | null
        }
        Update: {
          account_id?: string | null
          attachments?: Json | null
          body_fetched_at?: string | null
          body_html?: string | null
          body_text?: string | null
          created_at?: string | null
          folder?: string
          from_email?: string
          from_name?: string | null
          has_attachments?: boolean | null
          id?: string
          imap_uid?: number | null
          in_reply_to?: string | null
          is_alias?: boolean | null
          is_archived?: boolean | null
          is_read?: boolean | null
          is_starred?: boolean | null
          message_id?: string | null
          original_backup?: Json | null
          parse_error?: string | null
          parse_status?: string
          parser_version?: number
          raw_source?: string | null
          received_at?: string | null
          references_ids?: string | null
          reprocessed_at?: string | null
          snippet?: string | null
          subject?: string | null
          thread_id?: string | null
          to_email?: string
          to_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "email_inbox_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "email_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      email_logs: {
        Row: {
          attachments: Json
          bcc_emails: string[] | null
          body: string
          cc_emails: string[] | null
          client_id: string | null
          error_message: string | null
          from_email: string
          html_body: string | null
          id: string
          provider_message_id: string | null
          related_lead_id: string | null
          sent_at: string | null
          sent_by: string | null
          status: string | null
          subject: string
          template_id: string | null
          to_email: string
          trigger_type: string | null
        }
        Insert: {
          attachments?: Json
          bcc_emails?: string[] | null
          body: string
          cc_emails?: string[] | null
          client_id?: string | null
          error_message?: string | null
          from_email: string
          html_body?: string | null
          id?: string
          provider_message_id?: string | null
          related_lead_id?: string | null
          sent_at?: string | null
          sent_by?: string | null
          status?: string | null
          subject: string
          template_id?: string | null
          to_email: string
          trigger_type?: string | null
        }
        Update: {
          attachments?: Json
          bcc_emails?: string[] | null
          body?: string
          cc_emails?: string[] | null
          client_id?: string | null
          error_message?: string | null
          from_email?: string
          html_body?: string | null
          id?: string
          provider_message_id?: string | null
          related_lead_id?: string | null
          sent_at?: string | null
          sent_by?: string | null
          status?: string | null
          subject?: string
          template_id?: string | null
          to_email?: string
          trigger_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "email_logs_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "email_logs_related_lead_id_fkey"
            columns: ["related_lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "email_logs_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "email_templates"
            referencedColumns: ["id"]
          },
        ]
      }
      email_repair_runs: {
        Row: {
          account_id: string | null
          created_at: string
          error: string | null
          examined: number
          failed: number
          finished_at: string | null
          id: string
          limit_count: number
          mode: string
          not_found: number
          processed: number
          repaired: number
          results: Json
          started_at: string
          started_by: string | null
          status: string
          unchanged: number
          updated_at: string
        }
        Insert: {
          account_id?: string | null
          created_at?: string
          error?: string | null
          examined?: number
          failed?: number
          finished_at?: string | null
          id?: string
          limit_count?: number
          mode?: string
          not_found?: number
          processed?: number
          repaired?: number
          results?: Json
          started_at?: string
          started_by?: string | null
          status?: string
          unchanged?: number
          updated_at?: string
        }
        Update: {
          account_id?: string | null
          created_at?: string
          error?: string | null
          examined?: number
          failed?: number
          finished_at?: string | null
          id?: string
          limit_count?: number
          mode?: string
          not_found?: number
          processed?: number
          repaired?: number
          results?: Json
          started_at?: string
          started_by?: string | null
          status?: string
          unchanged?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "email_repair_runs_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "email_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      email_reprocess_queue: {
        Row: {
          account_id: string
          attempts: number
          created_at: string
          folder: string
          id: string
          imap_uid: number
          last_error: string | null
          next_attempt_at: string
          status: string
          updated_at: string
        }
        Insert: {
          account_id: string
          attempts?: number
          created_at?: string
          folder: string
          id?: string
          imap_uid: number
          last_error?: string | null
          next_attempt_at?: string
          status?: string
          updated_at?: string
        }
        Update: {
          account_id?: string
          attempts?: number
          created_at?: string
          folder?: string
          id?: string
          imap_uid?: number
          last_error?: string | null
          next_attempt_at?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "email_reprocess_queue_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "email_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      email_sync_runs: {
        Row: {
          account_id: string
          created_at: string
          error_code: string | null
          error_summary: string | null
          failed_count: number
          finished_at: string | null
          folders: Json
          id: string
          new_count: number
          recommended_action: string | null
          result: string
          started_at: string
          trigger_source: string
          updated_count: number
        }
        Insert: {
          account_id: string
          created_at?: string
          error_code?: string | null
          error_summary?: string | null
          failed_count?: number
          finished_at?: string | null
          folders?: Json
          id?: string
          new_count?: number
          recommended_action?: string | null
          result?: string
          started_at?: string
          trigger_source?: string
          updated_count?: number
        }
        Update: {
          account_id?: string
          created_at?: string
          error_code?: string | null
          error_summary?: string | null
          failed_count?: number
          finished_at?: string | null
          folders?: Json
          id?: string
          new_count?: number
          recommended_action?: string | null
          result?: string
          started_at?: string
          trigger_source?: string
          updated_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "email_sync_runs_account_id_fkey"
            columns: ["account_id"]
            isOneToOne: false
            referencedRelation: "email_accounts"
            referencedColumns: ["id"]
          },
        ]
      }
      email_sync_state: {
        Row: {
          account_id: string
          consecutive_errors: number | null
          folder: string
          last_error: string | null
          last_success_at: string | null
          last_synced_at: string
          last_uid: number
          locked_at: string | null
          status: string
          uidvalidity: number | null
        }
        Insert: {
          account_id: string
          consecutive_errors?: number | null
          folder: string
          last_error?: string | null
          last_success_at?: string | null
          last_synced_at?: string
          last_uid?: number
          locked_at?: string | null
          status?: string
          uidvalidity?: number | null
        }
        Update: {
          account_id?: string
          consecutive_errors?: number | null
          folder?: string
          last_error?: string | null
          last_success_at?: string | null
          last_synced_at?: string
          last_uid?: number
          locked_at?: string | null
          status?: string
          uidvalidity?: number | null
        }
        Relationships: []
      }
      email_templates: {
        Row: {
          body: string
          created_at: string | null
          created_by: string | null
          id: string
          is_active: boolean | null
          name: string
          subject: string
          trigger_event: string | null
          updated_at: string | null
        }
        Insert: {
          body: string
          created_at?: string | null
          created_by?: string | null
          id?: string
          is_active?: boolean | null
          name: string
          subject: string
          trigger_event?: string | null
          updated_at?: string | null
        }
        Update: {
          body?: string
          created_at?: string | null
          created_by?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
          subject?: string
          trigger_event?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      fernanda_inbound_effects: {
        Row: {
          channel_id: string
          claimed_at: string
          company_id: string
          conversation_id: string
          effect: string
          error_code: string | null
          invoke_consumed_at: string | null
          lease_token: string
          provider_message_id: string
          receipt: Json | null
          reserve_usd: number | null
          source_message_id: string
          status: string
          updated_at: string
          version: number
        }
        Insert: {
          channel_id: string
          claimed_at?: string
          company_id: string
          conversation_id: string
          effect: string
          error_code?: string | null
          invoke_consumed_at?: string | null
          lease_token?: string
          provider_message_id: string
          receipt?: Json | null
          reserve_usd?: number | null
          source_message_id: string
          status: string
          updated_at?: string
          version?: number
        }
        Update: {
          channel_id?: string
          claimed_at?: string
          company_id?: string
          conversation_id?: string
          effect?: string
          error_code?: string | null
          invoke_consumed_at?: string | null
          lease_token?: string
          provider_message_id?: string
          receipt?: Json | null
          reserve_usd?: number | null
          source_message_id?: string
          status?: string
          updated_at?: string
          version?: number
        }
        Relationships: []
      }
      fernanda_owner_canonical_inbox: {
        Row: {
          created_at: string
          error_code: string | null
          message: string
          message_type: string
          phone: string
          provider_message_id: string
          results: Json
          source_message_id: string
          status: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          error_code?: string | null
          message: string
          message_type: string
          phone?: string
          provider_message_id: string
          results?: Json
          source_message_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          error_code?: string | null
          message?: string
          message_type?: string
          phone?: string
          provider_message_id?: string
          results?: Json
          source_message_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      fernanda_owner_collection_close: {
        Row: {
          audio_provider_id: string
          claimed_at: string | null
          close_seq: number
          due_at: string
          error_code: string | null
          provider_message_id: string
          receipt: Json | null
          source_message_id: string
          status: string
          updated_at: string
        }
        Insert: {
          audio_provider_id: string
          claimed_at?: string | null
          close_seq: number
          due_at: string
          error_code?: string | null
          provider_message_id: string
          receipt?: Json | null
          source_message_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          audio_provider_id?: string
          claimed_at?: string | null
          close_seq?: number
          due_at?: string
          error_code?: string | null
          provider_message_id?: string
          receipt?: Json | null
          source_message_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      fernanda_owner_followup_episodes: {
        Row: {
          anchor_at: string
          anchor_provider: string
          anchor_source: string
          created_at: string
          document_id: string | null
          document_kind: string | null
          id: string
          phone: string
          runtime_stage: string | null
          stage: string
          status: string
          updated_at: string
        }
        Insert: {
          anchor_at: string
          anchor_provider: string
          anchor_source: string
          created_at?: string
          document_id?: string | null
          document_kind?: string | null
          id?: string
          phone: string
          runtime_stage?: string | null
          stage: string
          status?: string
          updated_at?: string
        }
        Update: {
          anchor_at?: string
          anchor_provider?: string
          anchor_source?: string
          created_at?: string
          document_id?: string | null
          document_kind?: string | null
          id?: string
          phone?: string
          runtime_stage?: string | null
          stage?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      fernanda_owner_followup_test_config: {
        Row: {
          enabled: boolean
          expires_at: string
          phone: string
        }
        Insert: {
          enabled?: boolean
          expires_at: string
          phone: string
        }
        Update: {
          enabled?: boolean
          expires_at?: string
          phone?: string
        }
        Relationships: []
      }
      fernanda_owner_followup_touches: {
        Row: {
          claimed_at: string | null
          due_at: string
          episode_id: string
          error_code: string | null
          generated_text: string | null
          generation_model: string | null
          generation_origin: string | null
          generation_validation: string | null
          receipt: Json | null
          status: string
          touch: number
          updated_at: string
        }
        Insert: {
          claimed_at?: string | null
          due_at: string
          episode_id: string
          error_code?: string | null
          generated_text?: string | null
          generation_model?: string | null
          generation_origin?: string | null
          generation_validation?: string | null
          receipt?: Json | null
          status?: string
          touch: number
          updated_at?: string
        }
        Update: {
          claimed_at?: string | null
          due_at?: string
          episode_id?: string
          error_code?: string | null
          generated_text?: string | null
          generation_model?: string | null
          generation_origin?: string | null
          generation_validation?: string | null
          receipt?: Json | null
          status?: string
          touch?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "fernanda_owner_followup_touches_episode_id_fkey"
            columns: ["episode_id"]
            isOneToOne: false
            referencedRelation: "fernanda_owner_followup_episodes"
            referencedColumns: ["id"]
          },
        ]
      }
      fernanda_owner_native_v2: {
        Row: {
          conversation_id: string
          created_at: string
          error_code: string | null
          event_id: string
          profile_name: string
          profile_source: string
          results: Json
          status: string
          updated_at: string
        }
        Insert: {
          conversation_id: string
          created_at?: string
          error_code?: string | null
          event_id: string
          profile_name: string
          profile_source: string
          results?: Json
          status?: string
          updated_at?: string
        }
        Update: {
          conversation_id?: string
          created_at?: string
          error_code?: string | null
          event_id?: string
          profile_name?: string
          profile_source?: string
          results?: Json
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      fernanda_owner_semantic_calls: {
        Row: {
          call_day: string
          created_at: string
          decision: string | null
          input_tokens: number | null
          model: string
          output_tokens: number | null
          provider_message_id: string
          source_message_id: string
          status: string
          updated_at: string
        }
        Insert: {
          call_day?: string
          created_at?: string
          decision?: string | null
          input_tokens?: number | null
          model: string
          output_tokens?: number | null
          provider_message_id: string
          source_message_id: string
          status: string
          updated_at?: string
        }
        Update: {
          call_day?: string
          created_at?: string
          decision?: string | null
          input_tokens?: number | null
          model?: string
          output_tokens?: number | null
          provider_message_id?: string
          source_message_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      fernanda_owner_welcome_tests: {
        Row: {
          conversation_id: string
          created_at: string
          event_id: string
          results: Json
          status: string
          updated_at: string
        }
        Insert: {
          conversation_id: string
          created_at?: string
          event_id: string
          results?: Json
          status?: string
          updated_at?: string
        }
        Update: {
          conversation_id?: string
          created_at?: string
          event_id?: string
          results?: Json
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      fernanda_stt_budget: {
        Row: {
          day: string
          limit_usd: number
          reserved_usd: number
          updated_at: string
        }
        Insert: {
          day: string
          limit_usd: number
          reserved_usd?: number
          updated_at?: string
        }
        Update: {
          day?: string
          limit_usd?: number
          reserved_usd?: number
          updated_at?: string
        }
        Relationships: []
      }
      import_logs: {
        Row: {
          created_at: string
          errors: Json | null
          failed_records: number | null
          file_name: string | null
          id: string
          import_type: string
          imported_by: string | null
          imported_records: number | null
          total_records: number | null
        }
        Insert: {
          created_at?: string
          errors?: Json | null
          failed_records?: number | null
          file_name?: string | null
          id?: string
          import_type: string
          imported_by?: string | null
          imported_records?: number | null
          total_records?: number | null
        }
        Update: {
          created_at?: string
          errors?: Json | null
          failed_records?: number | null
          file_name?: string | null
          id?: string
          import_type?: string
          imported_by?: string | null
          imported_records?: number | null
          total_records?: number | null
        }
        Relationships: []
      }
      inpi_ai_call_logs: {
        Row: {
          case_id: string | null
          correlation_id: string
          created_at: string
          dedicated_model: boolean
          duration_ms: number | null
          error_kind: string | null
          http_status: number | null
          id: string
          input_tokens: number | null
          model: string
          operation: string
          output_tokens: number | null
          prompt_version: string | null
          reasoning_effort: string | null
          resource_type: string
          status: string
        }
        Insert: {
          case_id?: string | null
          correlation_id: string
          created_at?: string
          dedicated_model?: boolean
          duration_ms?: number | null
          error_kind?: string | null
          http_status?: number | null
          id?: string
          input_tokens?: number | null
          model: string
          operation: string
          output_tokens?: number | null
          prompt_version?: string | null
          reasoning_effort?: string | null
          resource_type: string
          status: string
        }
        Update: {
          case_id?: string | null
          correlation_id?: string
          created_at?: string
          dedicated_model?: boolean
          duration_ms?: number | null
          error_kind?: string | null
          http_status?: number | null
          id?: string
          input_tokens?: number | null
          model?: string
          operation?: string
          output_tokens?: number | null
          prompt_version?: string | null
          reasoning_effort?: string | null
          resource_type?: string
          status?: string
        }
        Relationships: []
      }
      inpi_case_approvals: {
        Row: {
          approval_kind: string
          approved_at: string
          approved_by: string
          case_id: string
          content_hash: string
          documents_hash: string | null
          draft_version_id: string
          id: string
          invalidated_at: string | null
          invalidation_reason: string | null
          notes: string | null
          orientation_hash: string | null
        }
        Insert: {
          approval_kind: string
          approved_at?: string
          approved_by: string
          case_id: string
          content_hash: string
          documents_hash?: string | null
          draft_version_id: string
          id?: string
          invalidated_at?: string | null
          invalidation_reason?: string | null
          notes?: string | null
          orientation_hash?: string | null
        }
        Update: {
          approval_kind?: string
          approved_at?: string
          approved_by?: string
          case_id?: string
          content_hash?: string
          documents_hash?: string | null
          draft_version_id?: string
          id?: string
          invalidated_at?: string | null
          invalidation_reason?: string | null
          notes?: string | null
          orientation_hash?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "inpi_case_approvals_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "inpi_resource_cases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inpi_case_approvals_draft_version_id_fkey"
            columns: ["draft_version_id"]
            isOneToOne: false
            referencedRelation: "inpi_draft_versions"
            referencedColumns: ["id"]
          },
        ]
      }
      inpi_case_documents: {
        Row: {
          byte_size: number | null
          case_id: string
          category: string
          conversion_notes: string | null
          conversion_status: string
          converted_page_count: number | null
          created_at: string
          declared_mime_type: string | null
          display_order: number
          doc_number: number
          extracted_text: string | null
          extraction_notes: string | null
          extraction_status: string
          file_name: string
          id: string
          interpreted_pages: number | null
          is_active: boolean
          mime_type: string | null
          page_count: number | null
          processing_confirmed_at: string | null
          receipt_status: string
          replaced_by: string | null
          review_status: string
          sha256: string | null
          sheet_names: string[] | null
          storage_path: string
          unreadable_pages: number | null
          updated_at: string
          uploaded_by: string | null
          version: number
          vision_model: string | null
          vision_notes: string | null
          vision_read_at: string | null
          vision_read_pages: number
        }
        Insert: {
          byte_size?: number | null
          case_id: string
          category: string
          conversion_notes?: string | null
          conversion_status?: string
          converted_page_count?: number | null
          created_at?: string
          declared_mime_type?: string | null
          display_order?: number
          doc_number?: number
          extracted_text?: string | null
          extraction_notes?: string | null
          extraction_status?: string
          file_name: string
          id?: string
          interpreted_pages?: number | null
          is_active?: boolean
          mime_type?: string | null
          page_count?: number | null
          processing_confirmed_at?: string | null
          receipt_status?: string
          replaced_by?: string | null
          review_status?: string
          sha256?: string | null
          sheet_names?: string[] | null
          storage_path: string
          unreadable_pages?: number | null
          updated_at?: string
          uploaded_by?: string | null
          version?: number
          vision_model?: string | null
          vision_notes?: string | null
          vision_read_at?: string | null
          vision_read_pages?: number
        }
        Update: {
          byte_size?: number | null
          case_id?: string
          category?: string
          conversion_notes?: string | null
          conversion_status?: string
          converted_page_count?: number | null
          created_at?: string
          declared_mime_type?: string | null
          display_order?: number
          doc_number?: number
          extracted_text?: string | null
          extraction_notes?: string | null
          extraction_status?: string
          file_name?: string
          id?: string
          interpreted_pages?: number | null
          is_active?: boolean
          mime_type?: string | null
          page_count?: number | null
          processing_confirmed_at?: string | null
          receipt_status?: string
          replaced_by?: string | null
          review_status?: string
          sha256?: string | null
          sheet_names?: string[] | null
          storage_path?: string
          unreadable_pages?: number | null
          updated_at?: string
          uploaded_by?: string | null
          version?: number
          vision_model?: string | null
          vision_notes?: string | null
          vision_read_at?: string | null
          vision_read_pages?: number
        }
        Relationships: [
          {
            foreignKeyName: "inpi_case_documents_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "inpi_resource_cases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inpi_case_documents_replaced_by_fkey"
            columns: ["replaced_by"]
            isOneToOne: false
            referencedRelation: "inpi_case_documents"
            referencedColumns: ["id"]
          },
        ]
      }
      inpi_case_orientations: {
        Row: {
          case_id: string
          confirmed_at: string | null
          confirmed_by: string | null
          created_at: string
          documents_fingerprint: string | null
          editable_text: string | null
          human_edited: boolean
          id: string
          is_stale: boolean
          model: string | null
          sections: Json
          updated_at: string
          version: number
        }
        Insert: {
          case_id: string
          confirmed_at?: string | null
          confirmed_by?: string | null
          created_at?: string
          documents_fingerprint?: string | null
          editable_text?: string | null
          human_edited?: boolean
          id?: string
          is_stale?: boolean
          model?: string | null
          sections?: Json
          updated_at?: string
          version: number
        }
        Update: {
          case_id?: string
          confirmed_at?: string | null
          confirmed_by?: string | null
          created_at?: string
          documents_fingerprint?: string | null
          editable_text?: string | null
          human_edited?: boolean
          id?: string
          is_stale?: boolean
          model?: string | null
          sections?: Json
          updated_at?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "inpi_case_orientations_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "inpi_resource_cases"
            referencedColumns: ["id"]
          },
        ]
      }
      inpi_draft_reviews: {
        Row: {
          case_id: string
          content_hash: string
          created_at: string
          documents_hash: string | null
          findings: Json
          has_blocking: boolean
          id: string
          model: string | null
          prompt_version: string | null
          resource_id: string | null
          reviewed_by: string | null
          summary: string | null
          updated_at: string
        }
        Insert: {
          case_id: string
          content_hash: string
          created_at?: string
          documents_hash?: string | null
          findings?: Json
          has_blocking?: boolean
          id?: string
          model?: string | null
          prompt_version?: string | null
          resource_id?: string | null
          reviewed_by?: string | null
          summary?: string | null
          updated_at?: string
        }
        Update: {
          case_id?: string
          content_hash?: string
          created_at?: string
          documents_hash?: string | null
          findings?: Json
          has_blocking?: boolean
          id?: string
          model?: string | null
          prompt_version?: string | null
          resource_id?: string | null
          reviewed_by?: string | null
          summary?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "inpi_draft_reviews_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "inpi_resource_cases"
            referencedColumns: ["id"]
          },
        ]
      }
      inpi_draft_versions: {
        Row: {
          case_id: string
          content: string
          content_hash: string
          created_at: string
          created_by: string | null
          documents_fingerprint: string | null
          id: string
          internal_report: string | null
          model: string | null
          orientation_version: number | null
          prompt_version: string | null
          version: number
        }
        Insert: {
          case_id: string
          content: string
          content_hash: string
          created_at?: string
          created_by?: string | null
          documents_fingerprint?: string | null
          id?: string
          internal_report?: string | null
          model?: string | null
          orientation_version?: number | null
          prompt_version?: string | null
          version: number
        }
        Update: {
          case_id?: string
          content?: string
          content_hash?: string
          created_at?: string
          created_by?: string | null
          documents_fingerprint?: string | null
          id?: string
          internal_report?: string | null
          model?: string | null
          orientation_version?: number | null
          prompt_version?: string | null
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "inpi_draft_versions_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "inpi_resource_cases"
            referencedColumns: ["id"]
          },
        ]
      }
      inpi_export_packages: {
        Row: {
          approval_id: string | null
          case_id: string | null
          content_hash: string | null
          created_at: string
          documents_hash: string | null
          draft_version_id: string | null
          failed_documents: Json
          file_name: string | null
          generated_by: string | null
          id: string
          is_complete: boolean
          is_draft_stamped: boolean
          manifest: Json
          resource_id: string | null
          total_annexes: number
          total_pages: number | null
          updated_at: string
        }
        Insert: {
          approval_id?: string | null
          case_id?: string | null
          content_hash?: string | null
          created_at?: string
          documents_hash?: string | null
          draft_version_id?: string | null
          failed_documents?: Json
          file_name?: string | null
          generated_by?: string | null
          id?: string
          is_complete?: boolean
          is_draft_stamped?: boolean
          manifest?: Json
          resource_id?: string | null
          total_annexes?: number
          total_pages?: number | null
          updated_at?: string
        }
        Update: {
          approval_id?: string | null
          case_id?: string | null
          content_hash?: string | null
          created_at?: string
          documents_hash?: string | null
          draft_version_id?: string | null
          failed_documents?: Json
          file_name?: string | null
          generated_by?: string | null
          id?: string
          is_complete?: boolean
          is_draft_stamped?: boolean
          manifest?: Json
          resource_id?: string | null
          total_annexes?: number
          total_pages?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "inpi_export_packages_approval_id_fkey"
            columns: ["approval_id"]
            isOneToOne: false
            referencedRelation: "inpi_case_approvals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inpi_export_packages_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "inpi_resource_cases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inpi_export_packages_draft_version_id_fkey"
            columns: ["draft_version_id"]
            isOneToOne: false
            referencedRelation: "inpi_draft_versions"
            referencedColumns: ["id"]
          },
        ]
      }
      inpi_generation_jobs: {
        Row: {
          agent_name: string | null
          agent_strategy: string | null
          attempt: number
          case_id: string | null
          created_at: string
          error_code: string | null
          error_message: string | null
          extracted_data: Json | null
          heartbeat_at: string | null
          id: string
          owner_id: string | null
          pass1_content: string | null
          prepared_files: Json | null
          resource_type: string
          result_content: string | null
          run_token: string | null
          stage: string
          status: string
          updated_at: string
          user_orientation: string | null
        }
        Insert: {
          agent_name?: string | null
          agent_strategy?: string | null
          attempt?: number
          case_id?: string | null
          created_at?: string
          error_code?: string | null
          error_message?: string | null
          extracted_data?: Json | null
          heartbeat_at?: string | null
          id?: string
          owner_id?: string | null
          pass1_content?: string | null
          prepared_files?: Json | null
          resource_type: string
          result_content?: string | null
          run_token?: string | null
          stage?: string
          status?: string
          updated_at?: string
          user_orientation?: string | null
        }
        Update: {
          agent_name?: string | null
          agent_strategy?: string | null
          attempt?: number
          case_id?: string | null
          created_at?: string
          error_code?: string | null
          error_message?: string | null
          extracted_data?: Json | null
          heartbeat_at?: string | null
          id?: string
          owner_id?: string | null
          pass1_content?: string | null
          prepared_files?: Json | null
          resource_type?: string
          result_content?: string | null
          run_token?: string | null
          stage?: string
          status?: string
          updated_at?: string
          user_orientation?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "inpi_generation_jobs_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "inpi_resource_cases"
            referencedColumns: ["id"]
          },
        ]
      }
      inpi_knowledge_base: {
        Row: {
          category: string
          content: string
          created_at: string
          id: string
          is_active: boolean
          priority: number | null
          raw_html: string | null
          source_date: string | null
          source_url: string | null
          tags: string[] | null
          title: string
          updated_at: string
          valid_until: string | null
        }
        Insert: {
          category: string
          content: string
          created_at?: string
          id?: string
          is_active?: boolean
          priority?: number | null
          raw_html?: string | null
          source_date?: string | null
          source_url?: string | null
          tags?: string[] | null
          title: string
          updated_at?: string
          valid_until?: string | null
        }
        Update: {
          category?: string
          content?: string
          created_at?: string
          id?: string
          is_active?: boolean
          priority?: number | null
          raw_html?: string | null
          source_date?: string | null
          source_url?: string | null
          tags?: string[] | null
          title?: string
          updated_at?: string
          valid_until?: string | null
        }
        Relationships: []
      }
      inpi_resource_cases: {
        Row: {
          agent_id: string
          agent_name: string
          brand_name: string | null
          client_id: string | null
          created_at: string
          current_draft_version: number
          current_orientation_version: number
          id: string
          is_homologation: boolean
          last_error: string | null
          next_document_number: number
          owner_id: string
          process_number: string | null
          resource_id: string | null
          resource_type: string
          status: string
          updated_at: string
        }
        Insert: {
          agent_id: string
          agent_name: string
          brand_name?: string | null
          client_id?: string | null
          created_at?: string
          current_draft_version?: number
          current_orientation_version?: number
          id?: string
          is_homologation?: boolean
          last_error?: string | null
          next_document_number?: number
          owner_id: string
          process_number?: string | null
          resource_id?: string | null
          resource_type: string
          status?: string
          updated_at?: string
        }
        Update: {
          agent_id?: string
          agent_name?: string
          brand_name?: string | null
          client_id?: string | null
          created_at?: string
          current_draft_version?: number
          current_orientation_version?: number
          id?: string
          is_homologation?: boolean
          last_error?: string | null
          next_document_number?: number
          owner_id?: string
          process_number?: string | null
          resource_id?: string | null
          resource_type?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "inpi_resource_cases_resource_id_fkey"
            columns: ["resource_id"]
            isOneToOne: false
            referencedRelation: "inpi_resources"
            referencedColumns: ["id"]
          },
        ]
      }
      inpi_resource_evidences: {
        Row: {
          caption: string | null
          created_at: string
          display_order: number
          id: string
          included: boolean
          kind: string
          mime_type: string
          ocr_text: string | null
          page_number: number | null
          party: string
          placement: string
          resource_id: string
          source_file_name: string | null
          storage_path: string
          updated_at: string
        }
        Insert: {
          caption?: string | null
          created_at?: string
          display_order?: number
          id?: string
          included?: boolean
          kind?: string
          mime_type?: string
          ocr_text?: string | null
          page_number?: number | null
          party?: string
          placement?: string
          resource_id: string
          source_file_name?: string | null
          storage_path: string
          updated_at?: string
        }
        Update: {
          caption?: string | null
          created_at?: string
          display_order?: number
          id?: string
          included?: boolean
          kind?: string
          mime_type?: string
          ocr_text?: string | null
          page_number?: number | null
          party?: string
          placement?: string
          resource_id?: string
          source_file_name?: string | null
          storage_path?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "inpi_resource_evidences_resource_id_fkey"
            columns: ["resource_id"]
            isOneToOne: false
            referencedRelation: "inpi_resources"
            referencedColumns: ["id"]
          },
        ]
      }
      inpi_resources: {
        Row: {
          adjustments_history: Json | null
          approved_at: string | null
          brand_name: string | null
          created_at: string
          draft_content: string | null
          examiner_or_opponent: string | null
          final_content: string | null
          final_pdf_path: string | null
          holder: string | null
          id: string
          legal_basis: string | null
          ncl_class: string | null
          original_pdf_path: string | null
          process_number: string | null
          resource_type: string
          status: string
          updated_at: string
          user_id: string | null
        }
        Insert: {
          adjustments_history?: Json | null
          approved_at?: string | null
          brand_name?: string | null
          created_at?: string
          draft_content?: string | null
          examiner_or_opponent?: string | null
          final_content?: string | null
          final_pdf_path?: string | null
          holder?: string | null
          id?: string
          legal_basis?: string | null
          ncl_class?: string | null
          original_pdf_path?: string | null
          process_number?: string | null
          resource_type: string
          status?: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          adjustments_history?: Json | null
          approved_at?: string | null
          brand_name?: string | null
          created_at?: string
          draft_content?: string | null
          examiner_or_opponent?: string | null
          final_content?: string | null
          final_pdf_path?: string | null
          holder?: string | null
          id?: string
          legal_basis?: string | null
          ncl_class?: string | null
          original_pdf_path?: string | null
          process_number?: string | null
          resource_type?: string
          status?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      inpi_sync_logs: {
        Row: {
          categories_synced: string[] | null
          details: Json | null
          duration_ms: number | null
          error_message: string | null
          finished_at: string | null
          id: string
          items_created: number | null
          items_failed: number | null
          items_updated: number | null
          started_at: string
          status: string
          sync_type: string
        }
        Insert: {
          categories_synced?: string[] | null
          details?: Json | null
          duration_ms?: number | null
          error_message?: string | null
          finished_at?: string | null
          id?: string
          items_created?: number | null
          items_failed?: number | null
          items_updated?: number | null
          started_at?: string
          status?: string
          sync_type?: string
        }
        Update: {
          categories_synced?: string[] | null
          details?: Json | null
          duration_ms?: number | null
          error_message?: string | null
          finished_at?: string | null
          id?: string
          items_created?: number | null
          items_failed?: number | null
          items_updated?: number | null
          started_at?: string
          status?: string
          sync_type?: string
        }
        Relationships: []
      }
      inpiknowledgebase: {
        Row: {
          category: string
          content: string
          created_at: string | null
          id: string
          is_active: boolean | null
          priority: number | null
          raw_html: string | null
          source_date: string | null
          source_url: string | null
          tags: string[] | null
          title: string
          updated_at: string | null
          valid_until: string | null
        }
        Insert: {
          category: string
          content: string
          created_at?: string | null
          id: string
          is_active?: boolean | null
          priority?: number | null
          raw_html?: string | null
          source_date?: string | null
          source_url?: string | null
          tags?: string[] | null
          title: string
          updated_at?: string | null
          valid_until?: string | null
        }
        Update: {
          category?: string
          content?: string
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          priority?: number | null
          raw_html?: string | null
          source_date?: string | null
          source_url?: string | null
          tags?: string[] | null
          title?: string
          updated_at?: string | null
          valid_until?: string | null
        }
        Relationships: []
      }
      intelligence_process_history: {
        Row: {
          ano_finalizacao: number | null
          classe: string | null
          created_at: string
          id: string
          process_id: string | null
          resultado_final: string | null
          tempo_total_dias: number | null
          teve_exigencia: boolean | null
          teve_oposicao: boolean | null
          teve_recurso: boolean | null
          tipo_marca: string | null
          updated_at: string
        }
        Insert: {
          ano_finalizacao?: number | null
          classe?: string | null
          created_at?: string
          id?: string
          process_id?: string | null
          resultado_final?: string | null
          tempo_total_dias?: number | null
          teve_exigencia?: boolean | null
          teve_oposicao?: boolean | null
          teve_recurso?: boolean | null
          tipo_marca?: string | null
          updated_at?: string
        }
        Update: {
          ano_finalizacao?: number | null
          classe?: string | null
          created_at?: string
          id?: string
          process_id?: string | null
          resultado_final?: string | null
          tempo_total_dias?: number | null
          teve_exigencia?: boolean | null
          teve_oposicao?: boolean | null
          teve_recurso?: boolean | null
          tipo_marca?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "intelligence_process_history_process_id_fkey"
            columns: ["process_id"]
            isOneToOne: true
            referencedRelation: "brand_processes"
            referencedColumns: ["id"]
          },
        ]
      }
      invoices: {
        Row: {
          acordo_id: string | null
          amount: number
          asaas_customer_id: string | null
          asaas_invoice_id: string | null
          asaas_status_raw: string | null
          boleto_code: string | null
          cancelado_em: string | null
          cancelado_por: string | null
          cancelamento_motivo: string | null
          cobranca_origem_id: string | null
          contract_id: string | null
          created_at: string | null
          crm_action_id: string | null
          description: string
          due_date: string
          id: string
          invoice_url: string | null
          negociacao_id: string | null
          origem: string
          originado_pelo_crm: boolean
          payment_date: string | null
          payment_link: string | null
          payment_method: string | null
          pix_code: string | null
          pix_payload: string | null
          pix_qr_code: string | null
          process_id: string | null
          removida_em: string | null
          renegociacao_id: string | null
          status: string | null
          sync_status: string
          ultima_sincronizacao_asaas: string | null
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          acordo_id?: string | null
          amount: number
          asaas_customer_id?: string | null
          asaas_invoice_id?: string | null
          asaas_status_raw?: string | null
          boleto_code?: string | null
          cancelado_em?: string | null
          cancelado_por?: string | null
          cancelamento_motivo?: string | null
          cobranca_origem_id?: string | null
          contract_id?: string | null
          created_at?: string | null
          crm_action_id?: string | null
          description: string
          due_date: string
          id?: string
          invoice_url?: string | null
          negociacao_id?: string | null
          origem?: string
          originado_pelo_crm?: boolean
          payment_date?: string | null
          payment_link?: string | null
          payment_method?: string | null
          pix_code?: string | null
          pix_payload?: string | null
          pix_qr_code?: string | null
          process_id?: string | null
          removida_em?: string | null
          renegociacao_id?: string | null
          status?: string | null
          sync_status?: string
          ultima_sincronizacao_asaas?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          acordo_id?: string | null
          amount?: number
          asaas_customer_id?: string | null
          asaas_invoice_id?: string | null
          asaas_status_raw?: string | null
          boleto_code?: string | null
          cancelado_em?: string | null
          cancelado_por?: string | null
          cancelamento_motivo?: string | null
          cobranca_origem_id?: string | null
          contract_id?: string | null
          created_at?: string | null
          crm_action_id?: string | null
          description?: string
          due_date?: string
          id?: string
          invoice_url?: string | null
          negociacao_id?: string | null
          origem?: string
          originado_pelo_crm?: boolean
          payment_date?: string | null
          payment_link?: string | null
          payment_method?: string | null
          pix_code?: string | null
          pix_payload?: string | null
          pix_qr_code?: string | null
          process_id?: string | null
          removida_em?: string | null
          renegociacao_id?: string | null
          status?: string | null
          sync_status?: string
          ultima_sincronizacao_asaas?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "invoices_acordo_id_fkey"
            columns: ["acordo_id"]
            isOneToOne: false
            referencedRelation: "acordos_cliente"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_process_id_fkey"
            columns: ["process_id"]
            isOneToOne: false
            referencedRelation: "brand_processes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      journey_document_bindings: {
        Row: {
          channel_id: string
          company_id: string
          conversation_id: string
          document_id: string
          document_kind: string
          enabled: boolean
          execution_mode: string
          expected_signatory_cpf: string
          expected_signatory_name: string
          journey_id: string
        }
        Insert: {
          channel_id: string
          company_id: string
          conversation_id: string
          document_id: string
          document_kind: string
          enabled?: boolean
          execution_mode?: string
          expected_signatory_cpf: string
          expected_signatory_name: string
          journey_id: string
        }
        Update: {
          channel_id?: string
          company_id?: string
          conversation_id?: string
          document_id?: string
          document_kind?: string
          enabled?: boolean
          execution_mode?: string
          expected_signatory_cpf?: string
          expected_signatory_name?: string
          journey_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "journey_document_bindings_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: true
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      journey_simulated_signature_events: {
        Row: {
          actor_kind: string
          channel_id: string
          company_id: string
          conversation_id: string
          document_digest: string
          document_id: string
          document_kind: string
          id: string
          journey_id: string
          legal_signature: boolean
          owner_evidence_id: string
          receipt: Json | null
          simulated_at: string
          state: string
          test_run_id: string
        }
        Insert: {
          actor_kind?: string
          channel_id: string
          company_id: string
          conversation_id: string
          document_digest: string
          document_id: string
          document_kind: string
          id?: string
          journey_id: string
          legal_signature?: boolean
          owner_evidence_id: string
          receipt?: Json | null
          simulated_at?: string
          state?: string
          test_run_id: string
        }
        Update: {
          actor_kind?: string
          channel_id?: string
          company_id?: string
          conversation_id?: string
          document_digest?: string
          document_id?: string
          document_kind?: string
          id?: string
          journey_id?: string
          legal_signature?: boolean
          owner_evidence_id?: string
          receipt?: Json | null
          simulated_at?: string
          state?: string
          test_run_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "journey_simulated_signature_events_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      journey_test_asaas_ledger: {
        Row: {
          actor_kind: string
          amount: number
          created_at: string
          customer_id: string | null
          document_id: string
          evidence: Json
          legal_signature: boolean
          payment_id: string | null
          source_event_id: string
          status: string
          updated_at: string
        }
        Insert: {
          actor_kind: string
          amount: number
          created_at?: string
          customer_id?: string | null
          document_id: string
          evidence?: Json
          legal_signature?: boolean
          payment_id?: string | null
          source_event_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          actor_kind?: string
          amount?: number
          created_at?: string
          customer_id?: string | null
          document_id?: string
          evidence?: Json
          legal_signature?: boolean
          payment_id?: string | null
          source_event_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "journey_test_asaas_ledger_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: true
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      journey_test_contract_recoveries: {
        Row: {
          created_at: string | null
          evidence: Json
          old_event_id: string
          process_id: string
          request_id: string
          run_id: string
          status: string
          updated_at: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          evidence: Json
          old_event_id: string
          process_id: string
          request_id: string
          run_id: string
          status: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          evidence?: Json
          old_event_id?: string
          process_id?: string
          request_id?: string
          run_id?: string
          status?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      journey_test_preview_links: {
        Row: {
          created_at: string
          csrf: string
          document_digest: string
          document_id: string
          enabled: boolean
          expires_at: string
          owner_evidence_id: string
          test_run_id: string
          token: string
        }
        Insert: {
          created_at?: string
          csrf?: string
          document_digest: string
          document_id: string
          enabled?: boolean
          expires_at: string
          owner_evidence_id: string
          test_run_id: string
          token?: string
        }
        Update: {
          created_at?: string
          csrf?: string
          document_digest?: string
          document_id?: string
          enabled?: boolean
          expires_at?: string
          owner_evidence_id?: string
          test_run_id?: string
          token?: string
        }
        Relationships: [
          {
            foreignKeyName: "journey_test_preview_links_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      lead_activities: {
        Row: {
          activity_type: string
          admin_id: string | null
          content: string | null
          created_at: string
          id: string
          lead_id: string
        }
        Insert: {
          activity_type: string
          admin_id?: string | null
          content?: string | null
          created_at?: string
          id?: string
          lead_id: string
        }
        Update: {
          activity_type?: string
          admin_id?: string | null
          content?: string | null
          created_at?: string
          id?: string
          lead_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "lead_activities_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      lead_bot_attempt_events: {
        Row: {
          attempt_id: string
          code: string | null
          event_type: string
          http_status: number | null
          id: number
          recorded_at: string
        }
        Insert: {
          attempt_id: string
          code?: string | null
          event_type: string
          http_status?: number | null
          id?: never
          recorded_at?: string
        }
        Update: {
          attempt_id?: string
          code?: string | null
          event_type?: string
          http_status?: number | null
          id?: never
          recorded_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "lead_bot_attempt_events_attempt_id_fkey"
            columns: ["attempt_id"]
            isOneToOne: false
            referencedRelation: "lead_bot_attempts"
            referencedColumns: ["id"]
          },
        ]
      }
      lead_bot_attempts: {
        Row: {
          actor_id: string | null
          attempt_order: number
          created_at: string
          endpoint: string | null
          failure_class: string | null
          flow_failed: boolean
          flow_state: string
          http_status: number | null
          id: string
          lead_id: string
          provider_accepted_at: string | null
          resend_claim_id: string | null
          result_code: string | null
          search_id: string | null
          source: string
          state: string
          updated_at: string
        }
        Insert: {
          actor_id?: string | null
          attempt_order?: never
          created_at?: string
          endpoint?: string | null
          failure_class?: string | null
          flow_failed?: boolean
          flow_state?: string
          http_status?: number | null
          id?: string
          lead_id: string
          provider_accepted_at?: string | null
          resend_claim_id?: string | null
          result_code?: string | null
          search_id?: string | null
          source: string
          state?: string
          updated_at?: string
        }
        Update: {
          actor_id?: string | null
          attempt_order?: never
          created_at?: string
          endpoint?: string | null
          failure_class?: string | null
          flow_failed?: boolean
          flow_state?: string
          http_status?: number | null
          id?: string
          lead_id?: string
          provider_accepted_at?: string | null
          resend_claim_id?: string | null
          result_code?: string | null
          search_id?: string | null
          source?: string
          state?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "lead_bot_attempts_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_bot_attempts_resend_claim_id_fkey"
            columns: ["resend_claim_id"]
            isOneToOne: false
            referencedRelation: "lead_laudo_resend_claims"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lead_bot_attempts_search_id_fkey"
            columns: ["search_id"]
            isOneToOne: false
            referencedRelation: "viability_searches"
            referencedColumns: ["id"]
          },
        ]
      }
      lead_laudo_resend_claims: {
        Row: {
          created_at: string
          fail_reason: string | null
          id: string
          lead_id: string
          requested_by: string | null
          search_id: string | null
          state: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          fail_reason?: string | null
          id?: string
          lead_id: string
          requested_by?: string | null
          search_id?: string | null
          state: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          fail_reason?: string | null
          id?: string
          lead_id?: string
          requested_by?: string | null
          search_id?: string | null
          state?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "lead_laudo_resend_claims_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      lead_remarketing_campaigns: {
        Row: {
          body: string | null
          channels: string[] | null
          created_at: string
          created_by: string | null
          id: string
          name: string
          scheduled_at: string | null
          sent_at: string | null
          status: string
          subject: string | null
          target_origin: string[] | null
          target_status: string[] | null
          total_opened: number | null
          total_queued: number | null
          total_sent: number | null
          type: string
        }
        Insert: {
          body?: string | null
          channels?: string[] | null
          created_at?: string
          created_by?: string | null
          id?: string
          name: string
          scheduled_at?: string | null
          sent_at?: string | null
          status?: string
          subject?: string | null
          target_origin?: string[] | null
          target_status?: string[] | null
          total_opened?: number | null
          total_queued?: number | null
          total_sent?: number | null
          type?: string
        }
        Update: {
          body?: string | null
          channels?: string[] | null
          created_at?: string
          created_by?: string | null
          id?: string
          name?: string
          scheduled_at?: string | null
          sent_at?: string | null
          status?: string
          subject?: string | null
          target_origin?: string[] | null
          target_status?: string[] | null
          total_opened?: number | null
          total_queued?: number | null
          total_sent?: number | null
          type?: string
        }
        Relationships: []
      }
      lead_remarketing_queue: {
        Row: {
          body: string | null
          campaign_id: string | null
          channel: string
          created_at: string
          error_message: string | null
          id: string
          lead_id: string
          scheduled_for: string
          sent_at: string | null
          status: string
          subject: string | null
        }
        Insert: {
          body?: string | null
          campaign_id?: string | null
          channel?: string
          created_at?: string
          error_message?: string | null
          id?: string
          lead_id: string
          scheduled_for?: string
          sent_at?: string | null
          status?: string
          subject?: string | null
        }
        Update: {
          body?: string | null
          campaign_id?: string | null
          channel?: string
          created_at?: string
          error_message?: string | null
          id?: string
          lead_id?: string
          scheduled_for?: string
          sent_at?: string | null
          status?: string
          subject?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "lead_remarketing_queue_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      leads: {
        Row: {
          address: string | null
          assigned_to: string | null
          business_area: string | null
          city: string | null
          company_name: string | null
          converted_at: string | null
          converted_to_client_id: string | null
          cpf_cnpj: string | null
          created_at: string
          email: string | null
          email_opt_out: boolean | null
          estimated_value: number | null
          form_started_at: string | null
          full_name: string
          id: string
          last_activity_at: string | null
          last_reminder_sent_at: string | null
          lead_score: number | null
          lead_temperature: string | null
          notes: string | null
          origin: string | null
          phone: string | null
          remarketing_count: number | null
          state: string | null
          status: string
          tags: string[] | null
          updated_at: string
          zip_code: string | null
        }
        Insert: {
          address?: string | null
          assigned_to?: string | null
          business_area?: string | null
          city?: string | null
          company_name?: string | null
          converted_at?: string | null
          converted_to_client_id?: string | null
          cpf_cnpj?: string | null
          created_at?: string
          email?: string | null
          email_opt_out?: boolean | null
          estimated_value?: number | null
          form_started_at?: string | null
          full_name: string
          id?: string
          last_activity_at?: string | null
          last_reminder_sent_at?: string | null
          lead_score?: number | null
          lead_temperature?: string | null
          notes?: string | null
          origin?: string | null
          phone?: string | null
          remarketing_count?: number | null
          state?: string | null
          status?: string
          tags?: string[] | null
          updated_at?: string
          zip_code?: string | null
        }
        Update: {
          address?: string | null
          assigned_to?: string | null
          business_area?: string | null
          city?: string | null
          company_name?: string | null
          converted_at?: string | null
          converted_to_client_id?: string | null
          cpf_cnpj?: string | null
          created_at?: string
          email?: string | null
          email_opt_out?: boolean | null
          estimated_value?: number | null
          form_started_at?: string | null
          full_name?: string
          id?: string
          last_activity_at?: string | null
          last_reminder_sent_at?: string | null
          lead_score?: number | null
          lead_temperature?: string | null
          notes?: string | null
          origin?: string | null
          phone?: string | null
          remarketing_count?: number | null
          state?: string | null
          status?: string
          tags?: string[] | null
          updated_at?: string
          zip_code?: string | null
        }
        Relationships: []
      }
      lembrete_fila: {
        Row: {
          asaas_payment_id: string | null
          attempts: number
          batch_id: string | null
          cliente_nome: string | null
          created_at: string
          created_by: string | null
          id: string
          interval_minutes: number
          invoice_id: string | null
          last_error: string | null
          scheduled_at: string
          sent_at: string | null
          status: string
          tipo: string
          updated_at: string
        }
        Insert: {
          asaas_payment_id?: string | null
          attempts?: number
          batch_id?: string | null
          cliente_nome?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          interval_minutes?: number
          invoice_id?: string | null
          last_error?: string | null
          scheduled_at?: string
          sent_at?: string | null
          status?: string
          tipo?: string
          updated_at?: string
        }
        Update: {
          asaas_payment_id?: string | null
          attempts?: number
          batch_id?: string | null
          cliente_nome?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          interval_minutes?: number
          invoice_id?: string | null
          last_error?: string | null
          scheduled_at?: string
          sent_at?: string | null
          status?: string
          tipo?: string
          updated_at?: string
        }
        Relationships: []
      }
      login_history: {
        Row: {
          id: string
          ip_address: string | null
          login_at: string | null
          user_agent: string | null
          user_id: string | null
        }
        Insert: {
          id?: string
          ip_address?: string | null
          login_at?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          id?: string
          ip_address?: string | null
          login_at?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "login_history_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      marcas_ia_budget: {
        Row: {
          id: boolean
          spent_cents: number
          updated_at: string
        }
        Insert: {
          id?: boolean
          spent_cents?: number
          updated_at?: string
        }
        Update: {
          id?: boolean
          spent_cents?: number
          updated_at?: string
        }
        Relationships: []
      }
      marcas_ia_spend_log: {
        Row: {
          action: string
          created_at: string
          id: number
          reserved_cents: number
          session_id: string
        }
        Insert: {
          action: string
          created_at?: string
          id?: never
          reserved_cents: number
          session_id: string
        }
        Update: {
          action?: string
          created_at?: string
          id?: never
          reserved_cents?: number
          session_id?: string
        }
        Relationships: []
      }
      marketing_ab_tests: {
        Row: {
          campaign_id: string | null
          created_at: string | null
          created_by: string | null
          ended_at: string | null
          id: string
          started_at: string | null
          status: string | null
          test_name: string
          winner_variant: string | null
        }
        Insert: {
          campaign_id?: string | null
          created_at?: string | null
          created_by?: string | null
          ended_at?: string | null
          id?: string
          started_at?: string | null
          status?: string | null
          test_name: string
          winner_variant?: string | null
        }
        Update: {
          campaign_id?: string | null
          created_at?: string | null
          created_by?: string | null
          ended_at?: string | null
          id?: string
          started_at?: string | null
          status?: string | null
          test_name?: string
          winner_variant?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "marketing_ab_tests_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "marketing_campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      marketing_ab_variants: {
        Row: {
          clicks: number | null
          conversions: number | null
          cpl: number | null
          created_at: string | null
          ctr: number | null
          headline: string | null
          id: string
          impressions: number | null
          leads: number | null
          primary_text: string | null
          spend: number | null
          test_id: string
          updated_at: string | null
          variant_name: string
        }
        Insert: {
          clicks?: number | null
          conversions?: number | null
          cpl?: number | null
          created_at?: string | null
          ctr?: number | null
          headline?: string | null
          id?: string
          impressions?: number | null
          leads?: number | null
          primary_text?: string | null
          spend?: number | null
          test_id: string
          updated_at?: string | null
          variant_name: string
        }
        Update: {
          clicks?: number | null
          conversions?: number | null
          cpl?: number | null
          created_at?: string | null
          ctr?: number | null
          headline?: string | null
          id?: string
          impressions?: number | null
          leads?: number | null
          primary_text?: string | null
          spend?: number | null
          test_id?: string
          updated_at?: string | null
          variant_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "marketing_ab_variants_test_id_fkey"
            columns: ["test_id"]
            isOneToOne: false
            referencedRelation: "marketing_ab_tests"
            referencedColumns: ["id"]
          },
        ]
      }
      marketing_ad_performance: {
        Row: {
          ad_id: string | null
          campaign_id: string | null
          clicks: number | null
          conversions: number | null
          cpc: number | null
          cpm: number | null
          created_at: string | null
          ctr: number | null
          date: string
          id: string
          impressions: number | null
          leads_count: number | null
          platform: string
          revenue: number | null
          spend: number | null
        }
        Insert: {
          ad_id?: string | null
          campaign_id?: string | null
          clicks?: number | null
          conversions?: number | null
          cpc?: number | null
          cpm?: number | null
          created_at?: string | null
          ctr?: number | null
          date: string
          id?: string
          impressions?: number | null
          leads_count?: number | null
          platform?: string
          revenue?: number | null
          spend?: number | null
        }
        Update: {
          ad_id?: string | null
          campaign_id?: string | null
          clicks?: number | null
          conversions?: number | null
          cpc?: number | null
          cpm?: number | null
          created_at?: string | null
          ctr?: number | null
          date?: string
          id?: string
          impressions?: number | null
          leads_count?: number | null
          platform?: string
          revenue?: number | null
          spend?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "marketing_ad_performance_ad_id_fkey"
            columns: ["ad_id"]
            isOneToOne: false
            referencedRelation: "marketing_ads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "marketing_ad_performance_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "marketing_campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      marketing_ads: {
        Row: {
          ad_name: string | null
          adset_name: string | null
          campaign_id: string | null
          clicks: number | null
          conversions: number | null
          cpc: number | null
          cpl: number | null
          cpm: number | null
          created_at: string | null
          ctr: number | null
          id: string
          impressions: number | null
          leads_count: number | null
          meta_ad_id: string | null
          meta_adset_id: string | null
          platform: string
          revenue: number | null
          spend: number | null
          status: string | null
          updated_at: string | null
        }
        Insert: {
          ad_name?: string | null
          adset_name?: string | null
          campaign_id?: string | null
          clicks?: number | null
          conversions?: number | null
          cpc?: number | null
          cpl?: number | null
          cpm?: number | null
          created_at?: string | null
          ctr?: number | null
          id?: string
          impressions?: number | null
          leads_count?: number | null
          meta_ad_id?: string | null
          meta_adset_id?: string | null
          platform?: string
          revenue?: number | null
          spend?: number | null
          status?: string | null
          updated_at?: string | null
        }
        Update: {
          ad_name?: string | null
          adset_name?: string | null
          campaign_id?: string | null
          clicks?: number | null
          conversions?: number | null
          cpc?: number | null
          cpl?: number | null
          cpm?: number | null
          created_at?: string | null
          ctr?: number | null
          id?: string
          impressions?: number | null
          leads_count?: number | null
          meta_ad_id?: string | null
          meta_adset_id?: string | null
          platform?: string
          revenue?: number | null
          spend?: number | null
          status?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "marketing_ads_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "marketing_campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      marketing_attribution: {
        Row: {
          attribution_model: string | null
          client_id: string | null
          contract_id: string | null
          converted_at: string | null
          created_at: string
          fbclid: string | null
          gclid: string | null
          id: string
          invoice_id: string | null
          landing_page: string | null
          lead_id: string | null
          meta_ad_id: string | null
          meta_adset_id: string | null
          meta_campaign_id: string | null
          referrer: string | null
          revenue: number | null
          utm_campaign: string | null
          utm_content: string | null
          utm_medium: string | null
          utm_source: string | null
          utm_term: string | null
        }
        Insert: {
          attribution_model?: string | null
          client_id?: string | null
          contract_id?: string | null
          converted_at?: string | null
          created_at?: string
          fbclid?: string | null
          gclid?: string | null
          id?: string
          invoice_id?: string | null
          landing_page?: string | null
          lead_id?: string | null
          meta_ad_id?: string | null
          meta_adset_id?: string | null
          meta_campaign_id?: string | null
          referrer?: string | null
          revenue?: number | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
        }
        Update: {
          attribution_model?: string | null
          client_id?: string | null
          contract_id?: string | null
          converted_at?: string | null
          created_at?: string
          fbclid?: string | null
          gclid?: string | null
          id?: string
          invoice_id?: string | null
          landing_page?: string | null
          lead_id?: string | null
          meta_ad_id?: string | null
          meta_adset_id?: string | null
          meta_campaign_id?: string | null
          referrer?: string | null
          revenue?: number | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "marketing_attribution_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "marketing_attribution_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "leads"
            referencedColumns: ["id"]
          },
        ]
      }
      marketing_audience_suggestions: {
        Row: {
          confidence_score: number | null
          created_at: string | null
          description: string | null
          estimated_reach: string | null
          id: string
          is_applied: boolean | null
          name: string
          source: string | null
          suggestion_type: string
        }
        Insert: {
          confidence_score?: number | null
          created_at?: string | null
          description?: string | null
          estimated_reach?: string | null
          id?: string
          is_applied?: boolean | null
          name: string
          source?: string | null
          suggestion_type?: string
        }
        Update: {
          confidence_score?: number | null
          created_at?: string | null
          description?: string | null
          estimated_reach?: string | null
          id?: string
          is_applied?: boolean | null
          name?: string
          source?: string | null
          suggestion_type?: string
        }
        Relationships: []
      }
      marketing_budget_alerts: {
        Row: {
          alert_type: string
          campaign_id: string | null
          created_at: string | null
          current_value: number | null
          id: string
          is_triggered: boolean | null
          resolved_at: string | null
          threshold_value: number
          triggered_at: string | null
          updated_at: string | null
        }
        Insert: {
          alert_type: string
          campaign_id?: string | null
          created_at?: string | null
          current_value?: number | null
          id?: string
          is_triggered?: boolean | null
          resolved_at?: string | null
          threshold_value: number
          triggered_at?: string | null
          updated_at?: string | null
        }
        Update: {
          alert_type?: string
          campaign_id?: string | null
          created_at?: string | null
          current_value?: number | null
          id?: string
          is_triggered?: boolean | null
          resolved_at?: string | null
          threshold_value?: number
          triggered_at?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "marketing_budget_alerts_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "marketing_campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      marketing_campaigns: {
        Row: {
          ad_name: string | null
          adset_name: string | null
          campaign_name: string
          clicks: number | null
          conversions: number | null
          cpc: number | null
          cpl: number | null
          cpm: number | null
          created_at: string
          ctr: number | null
          daily_budget: number | null
          id: string
          impressions: number | null
          leads_count: number | null
          meta_campaign_id: string | null
          monthly_budget_limit: number | null
          platform: string | null
          revenue: number | null
          roi: number | null
          spend: number | null
          status: string | null
          synced_at: string | null
          updated_at: string
        }
        Insert: {
          ad_name?: string | null
          adset_name?: string | null
          campaign_name: string
          clicks?: number | null
          conversions?: number | null
          cpc?: number | null
          cpl?: number | null
          cpm?: number | null
          created_at?: string
          ctr?: number | null
          daily_budget?: number | null
          id?: string
          impressions?: number | null
          leads_count?: number | null
          meta_campaign_id?: string | null
          monthly_budget_limit?: number | null
          platform?: string | null
          revenue?: number | null
          roi?: number | null
          spend?: number | null
          status?: string | null
          synced_at?: string | null
          updated_at?: string
        }
        Update: {
          ad_name?: string | null
          adset_name?: string | null
          campaign_name?: string
          clicks?: number | null
          conversions?: number | null
          cpc?: number | null
          cpl?: number | null
          cpm?: number | null
          created_at?: string
          ctr?: number | null
          daily_budget?: number | null
          id?: string
          impressions?: number | null
          leads_count?: number | null
          meta_campaign_id?: string | null
          monthly_budget_limit?: number | null
          platform?: string | null
          revenue?: number | null
          roi?: number | null
          spend?: number | null
          status?: string | null
          synced_at?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      marketing_config: {
        Row: {
          budget_alert_enabled: boolean | null
          created_at: string
          google_ads_connected: boolean | null
          google_ads_customer_id: string | null
          id: string
          is_connected: boolean
          last_sync: string | null
          meta_business_id: string | null
          meta_pixel_id: string | null
          sync_interval_minutes: number | null
          updated_at: string
        }
        Insert: {
          budget_alert_enabled?: boolean | null
          created_at?: string
          google_ads_connected?: boolean | null
          google_ads_customer_id?: string | null
          id?: string
          is_connected?: boolean
          last_sync?: string | null
          meta_business_id?: string | null
          meta_pixel_id?: string | null
          sync_interval_minutes?: number | null
          updated_at?: string
        }
        Update: {
          budget_alert_enabled?: boolean | null
          created_at?: string
          google_ads_connected?: boolean | null
          google_ads_customer_id?: string | null
          id?: string
          is_connected?: boolean
          last_sync?: string | null
          meta_business_id?: string | null
          meta_pixel_id?: string | null
          sync_interval_minutes?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      marketing_conversions: {
        Row: {
          ad_id: string | null
          attribution_model: string | null
          campaign_id: string | null
          client_id: string | null
          contract_id: string | null
          created_at: string | null
          event_name: string
          event_value: number | null
          fbclid: string | null
          gclid: string | null
          id: string
          invoice_id: string | null
          lead_id: string | null
          platform: string | null
          utm_campaign: string | null
          utm_content: string | null
          utm_medium: string | null
          utm_source: string | null
          utm_term: string | null
        }
        Insert: {
          ad_id?: string | null
          attribution_model?: string | null
          campaign_id?: string | null
          client_id?: string | null
          contract_id?: string | null
          created_at?: string | null
          event_name: string
          event_value?: number | null
          fbclid?: string | null
          gclid?: string | null
          id?: string
          invoice_id?: string | null
          lead_id?: string | null
          platform?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
        }
        Update: {
          ad_id?: string | null
          attribution_model?: string | null
          campaign_id?: string | null
          client_id?: string | null
          contract_id?: string | null
          created_at?: string | null
          event_name?: string
          event_value?: number | null
          fbclid?: string | null
          gclid?: string | null
          id?: string
          invoice_id?: string | null
          lead_id?: string | null
          platform?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "marketing_conversions_ad_id_fkey"
            columns: ["ad_id"]
            isOneToOne: false
            referencedRelation: "marketing_ads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "marketing_conversions_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "marketing_campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      marketing_generated_ads: {
        Row: {
          call_to_action: string | null
          campaign_name: string | null
          created_at: string | null
          created_by: string | null
          description: string | null
          generated_by: string | null
          headline: string
          id: string
          objective: string | null
          platform: string
          primary_text: string
          status: string | null
          target_audience: string | null
          updated_at: string | null
        }
        Insert: {
          call_to_action?: string | null
          campaign_name?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          generated_by?: string | null
          headline: string
          id?: string
          objective?: string | null
          platform?: string
          primary_text: string
          status?: string | null
          target_audience?: string | null
          updated_at?: string | null
        }
        Update: {
          call_to_action?: string | null
          campaign_name?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          generated_by?: string | null
          headline?: string
          id?: string
          objective?: string | null
          platform?: string
          primary_text?: string
          status?: string | null
          target_audience?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      meeting_participants: {
        Row: {
          id: string
          joined_at: string | null
          left_at: string | null
          meeting_id: string
          status: string
          user_id: string
        }
        Insert: {
          id?: string
          joined_at?: string | null
          left_at?: string | null
          meeting_id: string
          status?: string
          user_id: string
        }
        Update: {
          id?: string
          joined_at?: string | null
          left_at?: string | null
          meeting_id?: string
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "meeting_participants_meeting_id_fkey"
            columns: ["meeting_id"]
            isOneToOne: false
            referencedRelation: "meetings"
            referencedColumns: ["id"]
          },
        ]
      }
      meetings: {
        Row: {
          conversation_id: string | null
          created_at: string
          created_by: string | null
          description: string | null
          duration_minutes: number | null
          google_event_id: string | null
          google_meet_link: string | null
          id: string
          meeting_type: string
          scheduled_at: string
          status: string
          title: string
          updated_at: string
        }
        Insert: {
          conversation_id?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          duration_minutes?: number | null
          google_event_id?: string | null
          google_meet_link?: string | null
          id?: string
          meeting_type?: string
          scheduled_at: string
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          conversation_id?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          duration_minutes?: number | null
          google_event_id?: string | null
          google_meet_link?: string | null
          id?: string
          meeting_type?: string
          scheduled_at?: string
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "meetings_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      negociacoes_devedor: {
        Row: {
          asaas_customer_id: string | null
          cliente_cpf_cnpj: string | null
          cliente_nome: string | null
          created_at: string
          created_by: string | null
          id: string
          motivo_cobranca: string | null
          observacao: string | null
          parcelas_originais_ids: string[] | null
          tipo: string
          valor_acrescimo: number
          valor_original_total: number
          valor_total: number
        }
        Insert: {
          asaas_customer_id?: string | null
          cliente_cpf_cnpj?: string | null
          cliente_nome?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          motivo_cobranca?: string | null
          observacao?: string | null
          parcelas_originais_ids?: string[] | null
          tipo: string
          valor_acrescimo?: number
          valor_original_total?: number
          valor_total?: number
        }
        Update: {
          asaas_customer_id?: string | null
          cliente_cpf_cnpj?: string | null
          cliente_nome?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          motivo_cobranca?: string | null
          observacao?: string | null
          parcelas_originais_ids?: string[] | null
          tipo?: string
          valor_acrescimo?: number
          valor_original_total?: number
          valor_total?: number
        }
        Relationships: []
      }
      notification_dispatch_logs: {
        Row: {
          attempts: number | null
          channel: string
          created_at: string
          error_message: string | null
          event_type: string
          id: string
          payload: Json | null
          recipient_email: string | null
          recipient_phone: string | null
          recipient_user_id: string | null
          response_body: string | null
          status: string
        }
        Insert: {
          attempts?: number | null
          channel: string
          created_at?: string
          error_message?: string | null
          event_type: string
          id?: string
          payload?: Json | null
          recipient_email?: string | null
          recipient_phone?: string | null
          recipient_user_id?: string | null
          response_body?: string | null
          status?: string
        }
        Update: {
          attempts?: number | null
          channel?: string
          created_at?: string
          error_message?: string | null
          event_type?: string
          id?: string
          payload?: Json | null
          recipient_email?: string | null
          recipient_phone?: string | null
          recipient_user_id?: string | null
          response_body?: string | null
          status?: string
        }
        Relationships: []
      }
      notification_logs: {
        Row: {
          channel: string
          error_message: string | null
          id: string
          notification_id: string | null
          recipient: string | null
          sent_at: string | null
          status: string
        }
        Insert: {
          channel: string
          error_message?: string | null
          id?: string
          notification_id?: string | null
          recipient?: string | null
          sent_at?: string | null
          status?: string
        }
        Update: {
          channel?: string
          error_message?: string | null
          id?: string
          notification_id?: string | null
          recipient?: string | null
          sent_at?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "notification_logs_notification_id_fkey"
            columns: ["notification_id"]
            isOneToOne: false
            referencedRelation: "notifications"
            referencedColumns: ["id"]
          },
        ]
      }
      notification_templates: {
        Row: {
          category: string
          created_at: string
          created_by: string | null
          id: string
          is_active: boolean
          message: string
          name: string
          title: string
          type: string
          updated_at: string
        }
        Insert: {
          category?: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          message: string
          name: string
          title: string
          type?: string
          updated_at?: string
        }
        Update: {
          category?: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          message?: string
          name?: string
          title?: string
          type?: string
          updated_at?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          channels: Json | null
          created_at: string | null
          id: string
          link: string | null
          message: string
          read: boolean | null
          title: string
          type: string | null
          user_id: string | null
        }
        Insert: {
          channels?: Json | null
          created_at?: string | null
          id?: string
          link?: string | null
          message: string
          read?: boolean | null
          title: string
          type?: string | null
          user_id?: string | null
        }
        Update: {
          channels?: Json | null
          created_at?: string | null
          id?: string
          link?: string | null
          message?: string
          read?: boolean | null
          title?: string
          type?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "notifications_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      parcelas_devedor: {
        Row: {
          asaas_payment_id: string | null
          created_at: string
          crm_action_id: string | null
          data_vencimento: string
          id: string
          invoice_url: string | null
          link_boleto: string | null
          motivo_cobranca: string | null
          negociacao_id: string
          numero_parcela: number
          originado_pelo_crm: boolean
          status: string | null
          updated_at: string
          valor: number
        }
        Insert: {
          asaas_payment_id?: string | null
          created_at?: string
          crm_action_id?: string | null
          data_vencimento: string
          id?: string
          invoice_url?: string | null
          link_boleto?: string | null
          motivo_cobranca?: string | null
          negociacao_id: string
          numero_parcela: number
          originado_pelo_crm?: boolean
          status?: string | null
          updated_at?: string
          valor: number
        }
        Update: {
          asaas_payment_id?: string | null
          created_at?: string
          crm_action_id?: string | null
          data_vencimento?: string
          id?: string
          invoice_url?: string | null
          link_boleto?: string | null
          motivo_cobranca?: string | null
          negociacao_id?: string
          numero_parcela?: number
          originado_pelo_crm?: boolean
          status?: string | null
          updated_at?: string
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "parcelas_devedor_negociacao_id_fkey"
            columns: ["negociacao_id"]
            isOneToOne: false
            referencedRelation: "negociacoes_devedor"
            referencedColumns: ["id"]
          },
        ]
      }
      parcelas_renegociadas: {
        Row: {
          asaas_payment_id: string | null
          created_at: string
          crm_action_id: string | null
          data_vencimento: string
          id: string
          invoice_url: string | null
          link_boleto: string | null
          motivo_cobranca: string
          numero_parcela: number
          originado_pelo_crm: boolean
          renegociacao_id: string
          status: string
          updated_at: string
          valor: number
        }
        Insert: {
          asaas_payment_id?: string | null
          created_at?: string
          crm_action_id?: string | null
          data_vencimento: string
          id?: string
          invoice_url?: string | null
          link_boleto?: string | null
          motivo_cobranca: string
          numero_parcela: number
          originado_pelo_crm?: boolean
          renegociacao_id: string
          status?: string
          updated_at?: string
          valor: number
        }
        Update: {
          asaas_payment_id?: string | null
          created_at?: string
          crm_action_id?: string | null
          data_vencimento?: string
          id?: string
          invoice_url?: string | null
          link_boleto?: string | null
          motivo_cobranca?: string
          numero_parcela?: number
          originado_pelo_crm?: boolean
          renegociacao_id?: string
          status?: string
          updated_at?: string
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "parcelas_renegociadas_renegociacao_id_fkey"
            columns: ["renegociacao_id"]
            isOneToOne: false
            referencedRelation: "renegociacoes"
            referencedColumns: ["id"]
          },
        ]
      }
      process_events: {
        Row: {
          created_at: string | null
          description: string | null
          event_date: string | null
          event_type: string
          id: string
          process_id: string | null
          rpi_number: string | null
          title: string
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          event_date?: string | null
          event_type: string
          id?: string
          process_id?: string | null
          rpi_number?: string | null
          title: string
        }
        Update: {
          created_at?: string | null
          description?: string | null
          event_date?: string | null
          event_type?: string
          id?: string
          process_id?: string | null
          rpi_number?: string | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "process_events_process_id_fkey"
            columns: ["process_id"]
            isOneToOne: false
            referencedRelation: "brand_processes"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          additional_emails: string[]
          additional_phones: string[]
          address: string | null
          address_complement: string | null
          address_number: string | null
          asaas_customer_id: string | null
          assigned_to: string | null
          birth_date: string | null
          city: string | null
          client_funnel_type: string | null
          cnae: string | null
          cnpj: string | null
          company_name: string | null
          contract_value: number | null
          cpf: string | null
          cpf_cnpj: string | null
          created_at: string | null
          created_by: string | null
          email: string
          full_name: string | null
          id: string
          is_special_client: boolean
          last_contact: string | null
          negativado: boolean
          negativado_em: string | null
          negativado_total: number | null
          neighborhood: string | null
          opening_date: string | null
          origin: string | null
          phone: string | null
          priority: string | null
          registration_status: string | null
          share_capital: number | null
          state: string | null
          trade_name: string | null
          updated_at: string | null
          zip_code: string | null
        }
        Insert: {
          additional_emails?: string[]
          additional_phones?: string[]
          address?: string | null
          address_complement?: string | null
          address_number?: string | null
          asaas_customer_id?: string | null
          assigned_to?: string | null
          birth_date?: string | null
          city?: string | null
          client_funnel_type?: string | null
          cnae?: string | null
          cnpj?: string | null
          company_name?: string | null
          contract_value?: number | null
          cpf?: string | null
          cpf_cnpj?: string | null
          created_at?: string | null
          created_by?: string | null
          email: string
          full_name?: string | null
          id: string
          is_special_client?: boolean
          last_contact?: string | null
          negativado?: boolean
          negativado_em?: string | null
          negativado_total?: number | null
          neighborhood?: string | null
          opening_date?: string | null
          origin?: string | null
          phone?: string | null
          priority?: string | null
          registration_status?: string | null
          share_capital?: number | null
          state?: string | null
          trade_name?: string | null
          updated_at?: string | null
          zip_code?: string | null
        }
        Update: {
          additional_emails?: string[]
          additional_phones?: string[]
          address?: string | null
          address_complement?: string | null
          address_number?: string | null
          asaas_customer_id?: string | null
          assigned_to?: string | null
          birth_date?: string | null
          city?: string | null
          client_funnel_type?: string | null
          cnae?: string | null
          cnpj?: string | null
          company_name?: string | null
          contract_value?: number | null
          cpf?: string | null
          cpf_cnpj?: string | null
          created_at?: string | null
          created_by?: string | null
          email?: string
          full_name?: string | null
          id?: string
          is_special_client?: boolean
          last_contact?: string | null
          negativado?: boolean
          negativado_em?: string | null
          negativado_total?: number | null
          neighborhood?: string | null
          opening_date?: string | null
          origin?: string | null
          phone?: string | null
          priority?: string | null
          registration_status?: string | null
          share_capital?: number | null
          state?: string | null
          trade_name?: string | null
          updated_at?: string | null
          zip_code?: string | null
        }
        Relationships: []
      }
      promo_cert_claim_history: {
        Row: {
          at: string
          contract_id: string
          event: string
          evidence: string | null
          hash: string
          id: number
          prev_detail: string | null
          prev_state: string | null
          proof_sha256: string | null
        }
        Insert: {
          at?: string
          contract_id: string
          event: string
          evidence?: string | null
          hash: string
          id?: number
          prev_detail?: string | null
          prev_state?: string | null
          proof_sha256?: string | null
        }
        Update: {
          at?: string
          contract_id?: string
          event?: string
          evidence?: string | null
          hash?: string
          id?: number
          prev_detail?: string | null
          prev_state?: string | null
          proof_sha256?: string | null
        }
        Relationships: []
      }
      promo_cert_claims: {
        Row: {
          attempts: number
          claimed_at: string
          contract_id: string
          detail: string | null
          hash: string
          state: string
          updated_at: string
        }
        Insert: {
          attempts?: number
          claimed_at?: string
          contract_id: string
          detail?: string | null
          hash: string
          state: string
          updated_at?: string
        }
        Update: {
          attempts?: number
          claimed_at?: string
          contract_id?: string
          detail?: string | null
          hash?: string
          state?: string
          updated_at?: string
        }
        Relationships: []
      }
      promotion_expiration_logs: {
        Row: {
          contract_ids: Json | null
          contracts_updated: number | null
          executed_at: string | null
          id: string
          status: string | null
        }
        Insert: {
          contract_ids?: Json | null
          contracts_updated?: number | null
          executed_at?: string | null
          id?: string
          status?: string | null
        }
        Update: {
          contract_ids?: Json | null
          contracts_updated?: number | null
          executed_at?: string | null
          id?: string
          status?: string | null
        }
        Relationships: []
      }
      publicacao_cobranca_schedule: {
        Row: {
          client_id: string | null
          client_responded_at: string | null
          created_at: string
          data_inicio: string
          id: string
          last_notif_at: string | null
          last_notif_bucket: string | null
          notif_1_at: string | null
          notif_1_channel: string | null
          notif_2_at: string | null
          notif_2_channel: string | null
          notif_3_at: string | null
          notif_3_channel: string | null
          publicacao_id: string
          responsavel_admin_id: string | null
          status: string
          updated_at: string
        }
        Insert: {
          client_id?: string | null
          client_responded_at?: string | null
          created_at?: string
          data_inicio?: string
          id?: string
          last_notif_at?: string | null
          last_notif_bucket?: string | null
          notif_1_at?: string | null
          notif_1_channel?: string | null
          notif_2_at?: string | null
          notif_2_channel?: string | null
          notif_3_at?: string | null
          notif_3_channel?: string | null
          publicacao_id: string
          responsavel_admin_id?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          client_id?: string | null
          client_responded_at?: string | null
          created_at?: string
          data_inicio?: string
          id?: string
          last_notif_at?: string | null
          last_notif_bucket?: string | null
          notif_1_at?: string | null
          notif_1_channel?: string | null
          notif_2_at?: string | null
          notif_2_channel?: string | null
          notif_3_at?: string | null
          notif_3_channel?: string | null
          publicacao_id?: string
          responsavel_admin_id?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "publicacao_cobranca_schedule_publicacao_id_fkey"
            columns: ["publicacao_id"]
            isOneToOne: true
            referencedRelation: "publicacoes_marcas"
            referencedColumns: ["id"]
          },
        ]
      }
      publicacao_logs: {
        Row: {
          admin_email: string | null
          admin_id: string | null
          campo_alterado: string
          created_at: string
          id: string
          publicacao_id: string
          valor_anterior: string | null
          valor_novo: string | null
        }
        Insert: {
          admin_email?: string | null
          admin_id?: string | null
          campo_alterado: string
          created_at?: string
          id?: string
          publicacao_id: string
          valor_anterior?: string | null
          valor_novo?: string | null
        }
        Update: {
          admin_email?: string | null
          admin_id?: string | null
          campo_alterado?: string
          created_at?: string
          id?: string
          publicacao_id?: string
          valor_anterior?: string | null
          valor_novo?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "publicacao_logs_publicacao_id_fkey"
            columns: ["publicacao_id"]
            isOneToOne: false
            referencedRelation: "publicacoes_marcas"
            referencedColumns: ["id"]
          },
        ]
      }
      publicacoes_marcas: {
        Row: {
          admin_id: string | null
          brand_name_rpi: string | null
          client_id: string | null
          comentarios_internos: string | null
          created_at: string
          cumprimento_at: string | null
          cumprimento_by: string | null
          cumprimento_ok: boolean
          cumprimento_status: string | null
          data_certificado: string | null
          data_decisao: string | null
          data_deposito: string | null
          data_publicacao_rpi: string | null
          data_renovacao: string | null
          descricao_prazo: string | null
          documento_rpi_url: string | null
          id: string
          last_notification_sent_at: string | null
          linking_method: string | null
          ncl_class: string | null
          oposicao_data: string | null
          oposicao_protocolada: boolean | null
          prazo_oposicao: string | null
          process_id: string | null
          process_number_rpi: string | null
          proximo_prazo_critico: string | null
          rpi_entry_id: string | null
          rpi_followup_due_date: string | null
          rpi_followup_start_date: string | null
          rpi_link: string | null
          rpi_number: string | null
          stale_since: string | null
          status: string
          tipo_publicacao: string | null
          updated_at: string
        }
        Insert: {
          admin_id?: string | null
          brand_name_rpi?: string | null
          client_id?: string | null
          comentarios_internos?: string | null
          created_at?: string
          cumprimento_at?: string | null
          cumprimento_by?: string | null
          cumprimento_ok?: boolean
          cumprimento_status?: string | null
          data_certificado?: string | null
          data_decisao?: string | null
          data_deposito?: string | null
          data_publicacao_rpi?: string | null
          data_renovacao?: string | null
          descricao_prazo?: string | null
          documento_rpi_url?: string | null
          id?: string
          last_notification_sent_at?: string | null
          linking_method?: string | null
          ncl_class?: string | null
          oposicao_data?: string | null
          oposicao_protocolada?: boolean | null
          prazo_oposicao?: string | null
          process_id?: string | null
          process_number_rpi?: string | null
          proximo_prazo_critico?: string | null
          rpi_entry_id?: string | null
          rpi_followup_due_date?: string | null
          rpi_followup_start_date?: string | null
          rpi_link?: string | null
          rpi_number?: string | null
          stale_since?: string | null
          status?: string
          tipo_publicacao?: string | null
          updated_at?: string
        }
        Update: {
          admin_id?: string | null
          brand_name_rpi?: string | null
          client_id?: string | null
          comentarios_internos?: string | null
          created_at?: string
          cumprimento_at?: string | null
          cumprimento_by?: string | null
          cumprimento_ok?: boolean
          cumprimento_status?: string | null
          data_certificado?: string | null
          data_decisao?: string | null
          data_deposito?: string | null
          data_publicacao_rpi?: string | null
          data_renovacao?: string | null
          descricao_prazo?: string | null
          documento_rpi_url?: string | null
          id?: string
          last_notification_sent_at?: string | null
          linking_method?: string | null
          ncl_class?: string | null
          oposicao_data?: string | null
          oposicao_protocolada?: boolean | null
          prazo_oposicao?: string | null
          process_id?: string | null
          process_number_rpi?: string | null
          proximo_prazo_critico?: string | null
          rpi_entry_id?: string | null
          rpi_followup_due_date?: string | null
          rpi_followup_start_date?: string | null
          rpi_link?: string | null
          rpi_number?: string | null
          stale_since?: string | null
          status?: string
          tipo_publicacao?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "publicacoes_marcas_process_id_fkey"
            columns: ["process_id"]
            isOneToOne: false
            referencedRelation: "brand_processes"
            referencedColumns: ["id"]
          },
        ]
      }
      renegociacoes: {
        Row: {
          asaas_customer_id: string | null
          cliente_cpf_cnpj: string | null
          cliente_nome: string | null
          created_at: string
          created_by: string | null
          id: string
          motivo_cobranca: string
          observacao: string | null
          parcelas_originais_ids: string[]
          valor_acrescimo: number
          valor_original_total: number
          valor_renegociado: number
        }
        Insert: {
          asaas_customer_id?: string | null
          cliente_cpf_cnpj?: string | null
          cliente_nome?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          motivo_cobranca: string
          observacao?: string | null
          parcelas_originais_ids?: string[]
          valor_acrescimo: number
          valor_original_total: number
          valor_renegociado: number
        }
        Update: {
          asaas_customer_id?: string | null
          cliente_cpf_cnpj?: string | null
          cliente_nome?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          motivo_cobranca?: string
          observacao?: string | null
          parcelas_originais_ids?: string[]
          valor_acrescimo?: number
          valor_original_total?: number
          valor_renegociado?: number
        }
        Relationships: []
      }
      responsavel_atribuicao: {
        Row: {
          atribuido_em: string
          atribuido_por: string | null
          entidade: string
          entidade_id: string
          id: string
          updated_at: string
          user_id: string | null
          user_nome: string | null
        }
        Insert: {
          atribuido_em?: string
          atribuido_por?: string | null
          entidade: string
          entidade_id: string
          id?: string
          updated_at?: string
          user_id?: string | null
          user_nome?: string | null
        }
        Update: {
          atribuido_em?: string
          atribuido_por?: string | null
          entidade?: string
          entidade_id?: string
          id?: string
          updated_at?: string
          user_id?: string | null
          user_nome?: string | null
        }
        Relationships: []
      }
      responsavel_historico: {
        Row: {
          acao: string
          created_at: string
          entidade: string
          entidade_id: string
          id: string
          observacao: string | null
          user_id: string | null
          user_nome: string | null
        }
        Insert: {
          acao: string
          created_at?: string
          entidade: string
          entidade_id: string
          id?: string
          observacao?: string | null
          user_id?: string | null
          user_nome?: string | null
        }
        Update: {
          acao?: string
          created_at?: string
          entidade?: string
          entidade_id?: string
          id?: string
          observacao?: string | null
          user_id?: string | null
          user_nome?: string | null
        }
        Relationships: []
      }
      rpi_enrichment_field_log: {
        Row: {
          applied_by: string | null
          created_at: string
          field_name: string
          id: string
          new_value: string | null
          previous_value: string | null
          process_number: string
          rpi_entry_id: string
        }
        Insert: {
          applied_by?: string | null
          created_at?: string
          field_name: string
          id?: string
          new_value?: string | null
          previous_value?: string | null
          process_number: string
          rpi_entry_id: string
        }
        Update: {
          applied_by?: string | null
          created_at?: string
          field_name?: string
          id?: string
          new_value?: string | null
          previous_value?: string | null
          process_number?: string
          rpi_entry_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "rpi_enrichment_field_log_rpi_entry_id_fkey"
            columns: ["rpi_entry_id"]
            isOneToOne: false
            referencedRelation: "rpi_entries"
            referencedColumns: ["id"]
          },
        ]
      }
      rpi_enrichment_queue: {
        Row: {
          attempts: number
          created_at: string
          id: string
          last_attempt_at: string | null
          last_error: string | null
          next_attempt_at: string
          process_number: string
          result: Json | null
          rpi_entry_id: string
          status: string
          updated_at: string
        }
        Insert: {
          attempts?: number
          created_at?: string
          id?: string
          last_attempt_at?: string | null
          last_error?: string | null
          next_attempt_at?: string
          process_number: string
          result?: Json | null
          rpi_entry_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          attempts?: number
          created_at?: string
          id?: string
          last_attempt_at?: string | null
          last_error?: string | null
          next_attempt_at?: string
          process_number?: string
          result?: Json | null
          rpi_entry_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "rpi_enrichment_queue_rpi_entry_id_fkey"
            columns: ["rpi_entry_id"]
            isOneToOne: false
            referencedRelation: "rpi_entries"
            referencedColumns: ["id"]
          },
        ]
      }
      rpi_entries: {
        Row: {
          apostila: string | null
          apresentacao: string | null
          attorney_name: string | null
          auto_link_source: string | null
          auto_linked_at: string | null
          brand_name: string | null
          concession_date: string | null
          created_at: string
          deposit_date: string | null
          dispatch_code: string | null
          dispatch_text: string | null
          dispatch_type: string | null
          dispatches: Json
          enrichment_status: string
          field_sources: Json
          holder_name: string | null
          id: string
          is_destituicao: boolean
          is_nomeacao: boolean
          is_substituicao: boolean
          last_reminder_sent_at: string | null
          linked_at: string | null
          match_candidates: Json
          matched_client_id: string | null
          matched_process_id: string | null
          natureza: string | null
          ncl_classes: string[] | null
          ncl_specifications: Json
          needs_human_review: boolean
          occurrences: Json
          occurrences_count: number
          process_block_hash: string | null
          process_number: string
          procurador_anterior: string | null
          procurador_novo: string | null
          procuradores: Json
          protocols: Json
          publication_date: string | null
          relation_confidence: number | null
          relation_primary: string | null
          relation_types: string[]
          requerentes: Json
          review_reason: string | null
          rpi_upload_id: string
          situacao_atual: string | null
          source_file_ref: string | null
          tag: string | null
          titulares: Json
          update_status: string | null
          updated_at: string | null
          updated_by: string | null
          validity_date: string | null
          vienna_classes: Json
        }
        Insert: {
          apostila?: string | null
          apresentacao?: string | null
          attorney_name?: string | null
          auto_link_source?: string | null
          auto_linked_at?: string | null
          brand_name?: string | null
          concession_date?: string | null
          created_at?: string
          deposit_date?: string | null
          dispatch_code?: string | null
          dispatch_text?: string | null
          dispatch_type?: string | null
          dispatches?: Json
          enrichment_status?: string
          field_sources?: Json
          holder_name?: string | null
          id?: string
          is_destituicao?: boolean
          is_nomeacao?: boolean
          is_substituicao?: boolean
          last_reminder_sent_at?: string | null
          linked_at?: string | null
          match_candidates?: Json
          matched_client_id?: string | null
          matched_process_id?: string | null
          natureza?: string | null
          ncl_classes?: string[] | null
          ncl_specifications?: Json
          needs_human_review?: boolean
          occurrences?: Json
          occurrences_count?: number
          process_block_hash?: string | null
          process_number: string
          procurador_anterior?: string | null
          procurador_novo?: string | null
          procuradores?: Json
          protocols?: Json
          publication_date?: string | null
          relation_confidence?: number | null
          relation_primary?: string | null
          relation_types?: string[]
          requerentes?: Json
          review_reason?: string | null
          rpi_upload_id: string
          situacao_atual?: string | null
          source_file_ref?: string | null
          tag?: string | null
          titulares?: Json
          update_status?: string | null
          updated_at?: string | null
          updated_by?: string | null
          validity_date?: string | null
          vienna_classes?: Json
        }
        Update: {
          apostila?: string | null
          apresentacao?: string | null
          attorney_name?: string | null
          auto_link_source?: string | null
          auto_linked_at?: string | null
          brand_name?: string | null
          concession_date?: string | null
          created_at?: string
          deposit_date?: string | null
          dispatch_code?: string | null
          dispatch_text?: string | null
          dispatch_type?: string | null
          dispatches?: Json
          enrichment_status?: string
          field_sources?: Json
          holder_name?: string | null
          id?: string
          is_destituicao?: boolean
          is_nomeacao?: boolean
          is_substituicao?: boolean
          last_reminder_sent_at?: string | null
          linked_at?: string | null
          match_candidates?: Json
          matched_client_id?: string | null
          matched_process_id?: string | null
          natureza?: string | null
          ncl_classes?: string[] | null
          ncl_specifications?: Json
          needs_human_review?: boolean
          occurrences?: Json
          occurrences_count?: number
          process_block_hash?: string | null
          process_number?: string
          procurador_anterior?: string | null
          procurador_novo?: string | null
          procuradores?: Json
          protocols?: Json
          publication_date?: string | null
          relation_confidence?: number | null
          relation_primary?: string | null
          relation_types?: string[]
          requerentes?: Json
          review_reason?: string | null
          rpi_upload_id?: string
          situacao_atual?: string | null
          source_file_ref?: string | null
          tag?: string | null
          titulares?: Json
          update_status?: string | null
          updated_at?: string | null
          updated_by?: string | null
          validity_date?: string | null
          vienna_classes?: Json
        }
        Relationships: [
          {
            foreignKeyName: "rpi_entries_rpi_upload_id_fkey"
            columns: ["rpi_upload_id"]
            isOneToOne: false
            referencedRelation: "rpi_uploads"
            referencedColumns: ["id"]
          },
        ]
      }
      rpi_process_lookups: {
        Row: {
          brand_name: string | null
          class_status: string | null
          created_at: string
          current_status: string | null
          detail_status: string | null
          expiry_date: string | null
          filing_date: string | null
          grant_date: string | null
          holder: string | null
          id: string
          last_error_at: string | null
          last_error_code: string | null
          legal_representative: string | null
          lookup_status: string
          nature: string | null
          ncl_class: string | null
          presentation: string | null
          priority_date: string | null
          process_number: string
          queried_at: string | null
          source: string | null
          source_url: string | null
          specification: string | null
          updated_at: string
        }
        Insert: {
          brand_name?: string | null
          class_status?: string | null
          created_at?: string
          current_status?: string | null
          detail_status?: string | null
          expiry_date?: string | null
          filing_date?: string | null
          grant_date?: string | null
          holder?: string | null
          id?: string
          last_error_at?: string | null
          last_error_code?: string | null
          legal_representative?: string | null
          lookup_status?: string
          nature?: string | null
          ncl_class?: string | null
          presentation?: string | null
          priority_date?: string | null
          process_number: string
          queried_at?: string | null
          source?: string | null
          source_url?: string | null
          specification?: string | null
          updated_at?: string
        }
        Update: {
          brand_name?: string | null
          class_status?: string | null
          created_at?: string
          current_status?: string | null
          detail_status?: string | null
          expiry_date?: string | null
          filing_date?: string | null
          grant_date?: string | null
          holder?: string | null
          id?: string
          last_error_at?: string | null
          last_error_code?: string | null
          legal_representative?: string | null
          lookup_status?: string
          nature?: string | null
          ncl_class?: string | null
          presentation?: string | null
          priority_date?: string | null
          process_number?: string
          queried_at?: string | null
          source?: string | null
          source_url?: string | null
          specification?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      rpi_uploads: {
        Row: {
          created_at: string
          file_name: string
          file_path: string
          id: string
          is_preview: boolean
          parse_progress: Json
          parse_stats: Json
          processed_at: string | null
          rpi_date: string | null
          rpi_number: string | null
          source_file_url: string | null
          status: string
          summary: string | null
          total_clients_matched: number | null
          total_mentions: number | null
          total_processes_found: number | null
          uploaded_by: string | null
        }
        Insert: {
          created_at?: string
          file_name: string
          file_path: string
          id?: string
          is_preview?: boolean
          parse_progress?: Json
          parse_stats?: Json
          processed_at?: string | null
          rpi_date?: string | null
          rpi_number?: string | null
          source_file_url?: string | null
          status?: string
          summary?: string | null
          total_clients_matched?: number | null
          total_mentions?: number | null
          total_processes_found?: number | null
          uploaded_by?: string | null
        }
        Update: {
          created_at?: string
          file_name?: string
          file_path?: string
          id?: string
          is_preview?: boolean
          parse_progress?: Json
          parse_stats?: Json
          processed_at?: string | null
          rpi_date?: string | null
          rpi_number?: string | null
          source_file_url?: string | null
          status?: string
          summary?: string | null
          total_clients_matched?: number | null
          total_mentions?: number | null
          total_processes_found?: number | null
          uploaded_by?: string | null
        }
        Relationships: []
      }
      signature_audit_log: {
        Row: {
          contract_id: string | null
          created_at: string | null
          event_data: Json | null
          event_type: string
          id: string
          ip_address: string | null
          user_agent: string | null
        }
        Insert: {
          contract_id?: string | null
          created_at?: string | null
          event_data?: Json | null
          event_type: string
          id?: string
          ip_address?: string | null
          user_agent?: string | null
        }
        Update: {
          contract_id?: string | null
          created_at?: string | null
          event_data?: Json | null
          event_type?: string
          id?: string
          ip_address?: string | null
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "signature_audit_log_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      signature_followups: {
        Row: {
          contract_id: string
          created_at: string
          id: string
          results: Json | null
          scheduled_at: string
          sent_at: string | null
          status: string
          step: number
          token: string | null
          updated_at: string
        }
        Insert: {
          contract_id: string
          created_at?: string
          id?: string
          results?: Json | null
          scheduled_at: string
          sent_at?: string | null
          status?: string
          step: number
          token?: string | null
          updated_at?: string
        }
        Update: {
          contract_id?: string
          created_at?: string
          id?: string
          results?: Json | null
          scheduled_at?: string
          sent_at?: string | null
          status?: string
          step?: number
          token?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "signature_followups_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      system_settings: {
        Row: {
          id: string
          key: string
          updated_at: string | null
          updated_by: string | null
          value: Json
        }
        Insert: {
          id?: string
          key: string
          updated_at?: string | null
          updated_by?: string | null
          value: Json
        }
        Update: {
          id?: string
          key?: string
          updated_at?: string | null
          updated_by?: string | null
          value?: Json
        }
        Relationships: []
      }
      upsell_engine_config: {
        Row: {
          engine_enabled: boolean | null
          global_confidence: number | null
          id: string
          last_optimization: string | null
          last_recalculation: string | null
          mode: string | null
          stats: Json | null
          updated_at: string
        }
        Insert: {
          engine_enabled?: boolean | null
          global_confidence?: number | null
          id?: string
          last_optimization?: string | null
          last_recalculation?: string | null
          mode?: string | null
          stats?: Json | null
          updated_at?: string
        }
        Update: {
          engine_enabled?: boolean | null
          global_confidence?: number | null
          id?: string
          last_optimization?: string | null
          last_recalculation?: string | null
          mode?: string | null
          stats?: Json | null
          updated_at?: string
        }
        Relationships: []
      }
      upsell_engine_weights: {
        Row: {
          confidence_index: number | null
          created_at: string
          dimension: string
          dimension_value: string
          id: string
          is_premium: boolean | null
          peso: number
          taxa_aceite: number | null
          total_aceites: number | null
          total_sugestoes: number | null
          updated_at: string
        }
        Insert: {
          confidence_index?: number | null
          created_at?: string
          dimension: string
          dimension_value: string
          id?: string
          is_premium?: boolean | null
          peso?: number
          taxa_aceite?: number | null
          total_aceites?: number | null
          total_sugestoes?: number | null
          updated_at?: string
        }
        Update: {
          confidence_index?: number | null
          created_at?: string
          dimension?: string
          dimension_value?: string
          id?: string
          is_premium?: boolean | null
          peso?: number
          taxa_aceite?: number | null
          total_aceites?: number | null
          total_sugestoes?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      upsell_monetization_logs: {
        Row: {
          aceitou: boolean | null
          classe_principal: string | null
          confidence_index: number | null
          created_at: string
          id: string
          justificativa: string | null
          score_comercial: number | null
          segmento: string | null
          upsell_sugerido: string
          upsell_tipo: string | null
          user_id: string | null
        }
        Insert: {
          aceitou?: boolean | null
          classe_principal?: string | null
          confidence_index?: number | null
          created_at?: string
          id?: string
          justificativa?: string | null
          score_comercial?: number | null
          segmento?: string | null
          upsell_sugerido: string
          upsell_tipo?: string | null
          user_id?: string | null
        }
        Update: {
          aceitou?: boolean | null
          classe_principal?: string | null
          confidence_index?: number | null
          created_at?: string
          id?: string
          justificativa?: string | null
          score_comercial?: number | null
          segmento?: string | null
          upsell_sugerido?: string
          upsell_tipo?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      viability_searches: {
        Row: {
          brand_name: string
          brand_stage: string | null
          business_area: string
          created_at: string | null
          email: string | null
          full_name: string | null
          hook_token_expires_at: string | null
          hook_token_hash: string | null
          id: string
          ip_hash: string | null
          laudo_delivered_at: string | null
          laudo_email_at: string | null
          laudo_email_provider_id: string | null
          laudo_email_status: string | null
          laudo_path: string | null
          laudo_token_expires_at: string | null
          laudo_token_hash: string | null
          phone: string | null
          prefill_token_expires_at: string | null
          prefill_token_hash: string | null
          result_level: string | null
        }
        Insert: {
          brand_name: string
          brand_stage?: string | null
          business_area: string
          created_at?: string | null
          email?: string | null
          full_name?: string | null
          hook_token_expires_at?: string | null
          hook_token_hash?: string | null
          id?: string
          ip_hash?: string | null
          laudo_delivered_at?: string | null
          laudo_email_at?: string | null
          laudo_email_provider_id?: string | null
          laudo_email_status?: string | null
          laudo_path?: string | null
          laudo_token_expires_at?: string | null
          laudo_token_hash?: string | null
          phone?: string | null
          prefill_token_expires_at?: string | null
          prefill_token_hash?: string | null
          result_level?: string | null
        }
        Update: {
          brand_name?: string
          brand_stage?: string | null
          business_area?: string
          created_at?: string | null
          email?: string | null
          full_name?: string | null
          hook_token_expires_at?: string | null
          hook_token_hash?: string | null
          id?: string
          ip_hash?: string | null
          laudo_delivered_at?: string | null
          laudo_email_at?: string | null
          laudo_email_provider_id?: string | null
          laudo_email_status?: string | null
          laudo_path?: string | null
          laudo_token_expires_at?: string | null
          laudo_token_hash?: string | null
          phone?: string | null
          prefill_token_expires_at?: string | null
          prefill_token_hash?: string | null
          result_level?: string | null
        }
        Relationships: []
      }
      webmarcas_agent_conversations: {
        Row: {
          collected_data: Json
          conversation_id: string
          created_at: string
          pending_action: Json | null
          phone: string
          stage: string
          subscriber_id: string
          summary: string
          updated_at: string
        }
        Insert: {
          collected_data?: Json
          conversation_id: string
          created_at?: string
          pending_action?: Json | null
          phone: string
          stage?: string
          subscriber_id: string
          summary?: string
          updated_at?: string
        }
        Update: {
          collected_data?: Json
          conversation_id?: string
          created_at?: string
          pending_action?: Json | null
          phone?: string
          stage?: string
          subscriber_id?: string
          summary?: string
          updated_at?: string
        }
        Relationships: []
      }
      webmarcas_agent_followups: {
        Row: {
          attempt_count: number
          cancelled_at: string | null
          conversation_id: string
          created_at: string
          due_at: string
          error_code: string | null
          id: string
          sent_at: string | null
          status: string
          step: number
          updated_at: string
        }
        Insert: {
          attempt_count?: number
          cancelled_at?: string | null
          conversation_id: string
          created_at?: string
          due_at: string
          error_code?: string | null
          id?: string
          sent_at?: string | null
          status?: string
          step: number
          updated_at?: string
        }
        Update: {
          attempt_count?: number
          cancelled_at?: string | null
          conversation_id?: string
          created_at?: string
          due_at?: string
          error_code?: string | null
          id?: string
          sent_at?: string | null
          status?: string
          step?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "webmarcas_agent_followups_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "webmarcas_agent_conversations"
            referencedColumns: ["conversation_id"]
          },
        ]
      }
      webmarcas_agent_inbox: {
        Row: {
          attempt_count: number
          conversation_id: string
          created_at: string
          error_code: string | null
          event_id: string
          id: string
          message: string
          message_type: string
          occurred_at: string
          phone: string
          status: string
          subscriber_id: string
          updated_at: string
        }
        Insert: {
          attempt_count?: number
          conversation_id: string
          created_at?: string
          error_code?: string | null
          event_id: string
          id?: string
          message: string
          message_type: string
          occurred_at: string
          phone: string
          status?: string
          subscriber_id: string
          updated_at?: string
        }
        Update: {
          attempt_count?: number
          conversation_id?: string
          created_at?: string
          error_code?: string | null
          event_id?: string
          id?: string
          message?: string
          message_type?: string
          occurred_at?: string
          phone?: string
          status?: string
          subscriber_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      webmarcas_agent_learned_answers: {
        Row: {
          answer: string | null
          answered_at: string | null
          answered_by: string | null
          asked_count: number
          first_asked_at: string
          id: string
          last_asked_at: string
          question_norm: string
          question_sample: string
          source: string
          status: string
        }
        Insert: {
          answer?: string | null
          answered_at?: string | null
          answered_by?: string | null
          asked_count?: number
          first_asked_at?: string
          id?: string
          last_asked_at?: string
          question_norm: string
          question_sample: string
          source?: string
          status?: string
        }
        Update: {
          answer?: string | null
          answered_at?: string | null
          answered_by?: string | null
          asked_count?: number
          first_asked_at?: string
          id?: string
          last_asked_at?: string
          question_norm?: string
          question_sample?: string
          source?: string
          status?: string
        }
        Relationships: []
      }
      webmarcas_agent_messages: {
        Row: {
          content: string
          conversation_id: string
          created_at: string
          event_id: string | null
          id: string
          role: string
        }
        Insert: {
          content: string
          conversation_id: string
          created_at?: string
          event_id?: string | null
          id?: string
          role: string
        }
        Update: {
          content?: string
          conversation_id?: string
          created_at?: string
          event_id?: string | null
          id?: string
          role?: string
        }
        Relationships: [
          {
            foreignKeyName: "webmarcas_agent_messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "webmarcas_agent_conversations"
            referencedColumns: ["conversation_id"]
          },
        ]
      }
      webmarcas_agent_tool_calls: {
        Row: {
          consent_at: string | null
          conversation_id: string
          created_at: string
          error_code: string | null
          id: string
          idempotency_key: string
          request: Json
          result: Json | null
          status: string
          tool: string
          updated_at: string
        }
        Insert: {
          consent_at?: string | null
          conversation_id: string
          created_at?: string
          error_code?: string | null
          id?: string
          idempotency_key: string
          request?: Json
          result?: Json | null
          status?: string
          tool: string
          updated_at?: string
        }
        Update: {
          consent_at?: string | null
          conversation_id?: string
          created_at?: string
          error_code?: string | null
          id?: string
          idempotency_key?: string
          request?: Json
          result?: Json | null
          status?: string
          tool?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "webmarcas_agent_tool_calls_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "webmarcas_agent_conversations"
            referencedColumns: ["conversation_id"]
          },
        ]
      }
      whatsapp_config: {
        Row: {
          api_key: string
          company_id: string | null
          created_at: string | null
          id: string
          instance_name: string | null
          is_active: boolean | null
          server_url: string | null
          updated_at: string | null
        }
        Insert: {
          api_key: string
          company_id?: string | null
          created_at?: string | null
          id?: string
          instance_name?: string | null
          is_active?: boolean | null
          server_url?: string | null
          updated_at?: string | null
        }
        Update: {
          api_key?: string
          company_id?: string | null
          created_at?: string | null
          id?: string
          instance_name?: string | null
          is_active?: boolean | null
          server_url?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      wm_form_control1509: {
        Row: {
          admitted: number
          capture_fail: number
          day_limit: number
          day_used: number
          day_window: number
          denied_capacity: number
          denied_disabled: number
          denied_rate: number
          enabled: boolean
          last_code: string | null
          last_event_at: string | null
          minute_limit: number
          minute_used: number
          minute_window: number
          parse_fail: number
          row_limit: number
          singleton: boolean
        }
        Insert: {
          admitted?: number
          capture_fail?: number
          day_limit: number
          day_used?: number
          day_window?: number
          denied_capacity?: number
          denied_disabled?: number
          denied_rate?: number
          enabled?: boolean
          last_code?: string | null
          last_event_at?: string | null
          minute_limit: number
          minute_used?: number
          minute_window?: number
          parse_fail?: number
          row_limit: number
          singleton?: boolean
        }
        Update: {
          admitted?: number
          capture_fail?: number
          day_limit?: number
          day_used?: number
          day_window?: number
          denied_capacity?: number
          denied_disabled?: number
          denied_rate?: number
          enabled?: boolean
          last_code?: string | null
          last_event_at?: string | null
          minute_limit?: number
          minute_used?: number
          minute_window?: number
          parse_fail?: number
          row_limit?: number
          singleton?: boolean
        }
        Relationships: []
      }
      wm_form_journeys1055: {
        Row: {
          acceptance_state: string
          brand_name: string
          business_area: string
          checkout_fingerprint: string | null
          checkout_observed: boolean
          created_at: string
          email: string
          full_name: string
          id: string
          initial_fingerprint: string
          phone: string
          producer_contract_id: string | null
          producer_lead_id: string | null
          proof_digest: string
          source: string
        }
        Insert: {
          acceptance_state?: string
          brand_name: string
          business_area: string
          checkout_fingerprint?: string | null
          checkout_observed?: boolean
          created_at?: string
          email: string
          full_name: string
          id: string
          initial_fingerprint: string
          phone: string
          producer_contract_id?: string | null
          producer_lead_id?: string | null
          proof_digest: string
          source?: string
        }
        Update: {
          acceptance_state?: string
          brand_name?: string
          business_area?: string
          checkout_fingerprint?: string | null
          checkout_observed?: boolean
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          initial_fingerprint?: string
          phone?: string
          producer_contract_id?: string | null
          producer_lead_id?: string | null
          proof_digest?: string
          source?: string
        }
        Relationships: []
      }
      wm_form_submission_tracking1625: {
        Row: {
          action_id: string | null
          admitted_at: string
          contract_id: string
          journey_id: string
          receipt: string | null
          signature_event_at: string | null
          signature_source: string | null
        }
        Insert: {
          action_id?: string | null
          admitted_at?: string
          contract_id: string
          journey_id: string
          receipt?: string | null
          signature_event_at?: string | null
          signature_source?: string | null
        }
        Update: {
          action_id?: string | null
          admitted_at?: string
          contract_id?: string
          journey_id?: string
          receipt?: string | null
          signature_event_at?: string | null
          signature_source?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      add_admin_role: { Args: { target_user_id: string }; Returns: undefined }
      admin_asaas_accounts: {
        Args: { p_owner?: string }
        Returns: {
          asaas_customer_id: string
          cliente_nome: string
          cobrancas: number
        }[]
      }
      admin_billing_situation: {
        Args: {
          p_account?: string
          p_client?: string
          p_due_from?: string
          p_due_to?: string
          p_from?: string
          p_origin?: string
          p_owner?: string
          p_payment_from?: string
          p_payment_method?: string
          p_payment_to?: string
          p_to?: string
        }
        Returns: Json
      }
      admin_invoices_list: {
        Args: {
          p_dir?: string
          p_from?: string
          p_limit?: number
          p_offset?: number
          p_owner?: string
          p_search?: string
          p_sort?: string
          p_status?: string
          p_to?: string
        }
        Returns: {
          amount: number
          asaas_invoice_id: string
          classificacao: string
          cliente_email: string
          cliente_nome: string
          created_at: string
          description: string
          due_date: string
          id: string
          invoice_url: string
          origem: string
          payment_date: string
          payment_method: string
          pix_code: string
          status: string
          sync_status: string
          total_count: number
          user_id: string
        }[]
      }
      admin_invoices_list_filtered: {
        Args: {
          p_account?: string
          p_client?: string
          p_dir?: string
          p_due_from?: string
          p_due_to?: string
          p_from?: string
          p_limit?: number
          p_offset?: number
          p_origin?: string
          p_owner?: string
          p_payment_from?: string
          p_payment_method?: string
          p_payment_to?: string
          p_search?: string
          p_situation?: string
          p_sort?: string
          p_to?: string
        }
        Returns: {
          amount: number
          asaas_invoice_id: string
          classificacao: string
          cliente_email: string
          cliente_nome: string
          created_at: string
          description: string
          due_date: string
          id: string
          invoice_url: string
          origem: string
          payment_date: string
          payment_method: string
          pix_code: string
          status: string
          sync_status: string
          total_count: number
          user_id: string
        }[]
      }
      admin_invoices_totals: {
        Args: { p_from?: string; p_owner?: string; p_to?: string }
        Returns: Json
      }
      ai_budget_mark_stale: {
        Args: { p_evidence: string; p_key: string; p_min_age: string }
        Returns: number
      }
      ai_budget_reconcile: {
        Args: {
          p_actual_micros: number
          p_evidence: string
          p_request_id: string
        }
        Returns: string
      }
      ai_budget_reserve: {
        Args: {
          p_key: string
          p_model: string
          p_request_id: string
          p_tag: string
          p_worst_micros: number
        }
        Returns: string
      }
      ai_budget_settle: {
        Args: {
          p_actual_micros: number
          p_evidence: string
          p_request_id: string
        }
        Returns: string
      }
      ai_budget_status: {
        Args: { p_key: string }
        Returns: {
          cap_micros: number
          oldest_open_age: string
          reserved_count: number
          reserved_micros: number
          spent_micros: number
          uncertain_count: number
          uncertain_micros: number
        }[]
      }
      annuity_claim_items: {
        Args: { p_campaign: string; p_limit: number }
        Returns: {
          amount_cents: number
          asaas_payment_id: string | null
          attempts: number
          boleto_url: string | null
          brands: string[]
          campaign_id: string
          client_email: string | null
          client_id: string
          client_name: string | null
          contract_id: string | null
          contract_ref_date: string | null
          created_at: string
          doc_digits: string | null
          due_date: string | null
          eligibility: string
          email_sent_at: string | null
          email_status: string
          emitted_at: string | null
          exercicio: number
          financial_status: string
          generation_status: string
          id: string
          invoice_id: string | null
          is_test: boolean
          last_error: string | null
          lease_until: string | null
          manual_at: string | null
          manual_by: string | null
          reason: string | null
          updated_at: string
        }[]
        SetofOptions: {
          from: "*"
          to: "annuity_items"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      annuity_reserve_email: { Args: never; Returns: boolean }
      arm_fernanda_owner_close: {
        Args: { p_episode: string; p_hours?: number }
        Returns: boolean
      }
      arm_fernanda_owner_followups: {
        Args: {
          p_document?: string
          p_kind?: string
          p_provider: string
          p_runtime_stage?: string
          p_source: string
          p_stage: string
        }
        Returns: string
      }
      calculate_predictive_score: { Args: { p_classe?: string }; Returns: Json }
      cancel_fernanda_owner_followups: { Args: never; Returns: boolean }
      cancel_webmarcas_agent_followups: {
        Args: { p_conversation_id: string }
        Returns: undefined
      }
      claim_cobranca_fila: {
        Args: never
        Returns: {
          agendado_para: string
          claimed_at: string | null
          created_at: string
          erro: string | null
          id: string
          invoice_id: string
          processado_em: string | null
          resultado: Json | null
          status: string
          tentativas: number
          tipo: string
        }[]
        SetofOptions: {
          from: "*"
          to: "cobranca_fila"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      claim_contract_payment: {
        Args: { p_claim_id: string; p_contract_id: string }
        Returns: Json
      }
      claim_fernanda_inbound_effect: {
        Args: {
          p_channel: string
          p_company: string
          p_conversation: string
          p_effect: string
          p_provider: string
          p_source: string
        }
        Returns: {
          channel_id: string
          claimed_at: string
          company_id: string
          conversation_id: string
          effect: string
          error_code: string | null
          invoke_consumed_at: string | null
          lease_token: string
          provider_message_id: string
          receipt: Json | null
          reserve_usd: number | null
          source_message_id: string
          status: string
          updated_at: string
          version: number
        }[]
        SetofOptions: {
          from: "*"
          to: "fernanda_inbound_effects"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      claim_fernanda_owner_canonical: {
        Args: never
        Returns: {
          created_at: string
          error_code: string | null
          message: string
          message_type: string
          phone: string
          provider_message_id: string
          results: Json
          source_message_id: string
          status: string
          updated_at: string
        }[]
        SetofOptions: {
          from: "*"
          to: "fernanda_owner_canonical_inbox"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      claim_fernanda_owner_close: {
        Args: never
        Returns: {
          claimed_at: string | null
          due_at: string
          episode_id: string
          error_code: string | null
          generated_text: string | null
          generation_model: string | null
          generation_origin: string | null
          generation_validation: string | null
          receipt: Json | null
          status: string
          touch: number
          updated_at: string
        }[]
        SetofOptions: {
          from: "*"
          to: "fernanda_owner_followup_touches"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      claim_fernanda_owner_collection_close: {
        Args: never
        Returns: {
          audio_provider_id: string
          claimed_at: string | null
          close_seq: number
          due_at: string
          error_code: string | null
          provider_message_id: string
          receipt: Json | null
          source_message_id: string
          status: string
          updated_at: string
        }[]
        SetofOptions: {
          from: "*"
          to: "fernanda_owner_collection_close"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      claim_fernanda_owner_followup: {
        Args: never
        Returns: {
          claimed_at: string | null
          due_at: string
          episode_id: string
          error_code: string | null
          generated_text: string | null
          generation_model: string | null
          generation_origin: string | null
          generation_validation: string | null
          receipt: Json | null
          status: string
          touch: number
          updated_at: string
        }[]
        SetofOptions: {
          from: "*"
          to: "fernanda_owner_followup_touches"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      claim_webmarcas_agent_conversation_events: {
        Args: { p_conversation_id: string }
        Returns: {
          attempt_count: number
          conversation_id: string
          created_at: string
          error_code: string | null
          event_id: string
          id: string
          message: string
          message_type: string
          occurred_at: string
          phone: string
          status: string
          subscriber_id: string
          updated_at: string
        }[]
        SetofOptions: {
          from: "*"
          to: "webmarcas_agent_inbox"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      claim_webmarcas_agent_event: {
        Args: never
        Returns: {
          attempt_count: number
          conversation_id: string
          created_at: string
          error_code: string | null
          event_id: string
          id: string
          message: string
          message_type: string
          occurred_at: string
          phone: string
          status: string
          subscriber_id: string
          updated_at: string
        }[]
        SetofOptions: {
          from: "*"
          to: "webmarcas_agent_inbox"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      claim_webmarcas_agent_followup: {
        Args: never
        Returns: {
          attempt_count: number
          cancelled_at: string | null
          conversation_id: string
          created_at: string
          due_at: string
          error_code: string | null
          id: string
          sent_at: string | null
          status: string
          step: number
          updated_at: string
        }[]
        SetofOptions: {
          from: "*"
          to: "webmarcas_agent_followups"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      classificar_cobranca: {
        Args: { p_due_date: string; p_status: string; p_sync_status: string }
        Returns: string
      }
      classificar_situacao_cobranca: {
        Args: { p_due_date: string; p_status: string; p_sync_status: string }
        Returns: string
      }
      commit_journey_simulated_signature: {
        Args: {
          p_document: string
          p_html: string
          p_owner_evidence: string
          p_test_run: string
        }
        Returns: string
      }
      consume_fernanda_owner_semantic: {
        Args: { p_provider: string; p_source: string }
        Returns: boolean
      }
      consume_fernanda_stt_invocation: {
        Args: { p_company: string; p_provider: string; p_source: string }
        Returns: boolean
      }
      consume_profile4_known_contract_recovery: {
        Args: {
          p_area: string
          p_request: string
          p_run: string
          p_source: string
        }
        Returns: boolean
      }
      enfileirar_regua_cobranca: { Args: { p_hoje?: string }; Returns: Json }
      finish_contract_payment: {
        Args: {
          p_claim_id: string
          p_contract_id: string
          p_response: Json
          p_state: string
        }
        Returns: boolean
      }
      finish_fernanda_inbound_effect: {
        Args: {
          p_company: string
          p_effect: string
          p_error: string
          p_lease: string
          p_receipt: Json
          p_source: string
          p_status: string
        }
        Returns: boolean
      }
      get_annual_evolution: { Args: never; Returns: Json }
      get_auth_user_id_by_email: {
        Args: { lookup_email: string }
        Returns: string
      }
      get_class_ranking: { Args: never; Returns: Json }
      get_client_process_lookup: {
        Args: { p_process_number: string }
        Returns: {
          brand_name: string | null
          class_status: string | null
          created_at: string
          current_status: string | null
          detail_status: string | null
          expiry_date: string | null
          filing_date: string | null
          grant_date: string | null
          holder: string | null
          id: string
          last_error_at: string | null
          last_error_code: string | null
          legal_representative: string | null
          lookup_status: string
          nature: string | null
          ncl_class: string | null
          presentation: string | null
          priority_date: string | null
          process_number: string
          queried_at: string | null
          source: string | null
          source_url: string | null
          specification: string | null
          updated_at: string
        }[]
        SetofOptions: {
          from: "*"
          to: "rpi_process_lookups"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      get_client_process_lookups: {
        Args: never
        Returns: {
          brand_name: string | null
          class_status: string | null
          created_at: string
          current_status: string | null
          detail_status: string | null
          expiry_date: string | null
          filing_date: string | null
          grant_date: string | null
          holder: string | null
          id: string
          last_error_at: string | null
          last_error_code: string | null
          legal_representative: string | null
          lookup_status: string
          nature: string | null
          ncl_class: string | null
          presentation: string | null
          priority_date: string | null
          process_number: string
          queried_at: string | null
          source: string | null
          source_url: string | null
          specification: string | null
          updated_at: string
        }[]
        SetofOptions: {
          from: "*"
          to: "rpi_process_lookups"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      has_current_user_role: {
        Args: { _role: Database["public"]["Enums"]["app_role"] }
        Returns: boolean
      }
      has_financial_permission: { Args: { _user_id: string }; Returns: boolean }
      has_inpi_resources_access: {
        Args: { _need_edit?: boolean; _user_id: string }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      ingest_fernanda_owner_canonical: {
        Args: {
          p_provider: string
          p_source: string
          p_text: string
          p_type: string
        }
        Returns: boolean
      }
      ingest_webmarcas_agent_event: {
        Args: {
          p_conversation_id: string
          p_event_id: string
          p_message: string
          p_message_type: string
          p_occurred_at: string
          p_phone: string
          p_subscriber_id: string
        }
        Returns: boolean
      }
      is_assigned_admin_of_current_user: {
        Args: { _admin_id: string }
        Returns: boolean
      }
      is_conversation_participant: {
        Args: { _conversation_id: string; _user_id: string }
        Returns: boolean
      }
      is_master_user: { Args: never; Returns: boolean }
      is_meeting_participant: {
        Args: { _meeting_id: string; _user_id: string }
        Returns: boolean
      }
      marcas_ia_spend: {
        Args: {
          p_action: string
          p_amount_cents: number
          p_cap_session_cents: number
          p_cap_total_cents: number
          p_session_id: string
        }
        Returns: Json
      }
      merge_duplicate_clients: {
        Args: { keep_id: string; merge_id: string }
        Returns: undefined
      }
      nome_ordenavel: { Args: { p: string }; Returns: string }
      only_digits: { Args: { s: string }; Returns: string }
      profiles_by_doc_digits: {
        Args: { p_doc: string }
        Returns: {
          id: string
        }[]
      }
      promo_access_budget: {
        Args: { _kind: string; _limit: number }
        Returns: boolean
      }
      promo_access_check: {
        Args: { _hash: string; _order: string }
        Returns: boolean
      }
      promo_access_contact_confirm: {
        Args: { _code_hash: string; _order: string }
        Returns: boolean
      }
      promo_access_contact_start: {
        Args: {
          _channel: string
          _code_hash: string
          _contact_hash: string
          _order: string
          _ttl_min: number
        }
        Returns: Json
      }
      promo_access_contact_state: { Args: { _order: string }; Returns: boolean }
      promo_access_cr_peek: { Args: { _contact_hash: string }; Returns: Json }
      promo_access_cr_start: {
        Args: {
          _code_hash: string
          _contact_hash: string
          _nonce_hash: string
          _ttl_min: number
        }
        Returns: Json
      }
      promo_access_cr_verify: {
        Args: {
          _code_hash: string
          _contact_hash: string
          _gens: number[]
          _new_hashes: string[]
          _nonce_hash: string
          _orders: string[]
          _ttl_days: number
        }
        Returns: Json
      }
      promo_access_gen: { Args: { _order: string }; Returns: Json }
      promo_access_issue: {
        Args: { _hash: string; _order: string; _ttl_days: number }
        Returns: string
      }
      promo_access_recovery_start: {
        Args: { _code_hash: string; _order: string; _ttl_min: number }
        Returns: Json
      }
      promo_access_recovery_verify: {
        Args: {
          _code_hash: string
          _expect_gen: number
          _new_hash: string
          _order: string
          _ttl_days: number
        }
        Returns: string
      }
      promo_ai28_claim: {
        Args: { _key: string; _owner: string }
        Returns: Json
      }
      promo_ai28_finish: {
        Args: { _key: string; _owner: string; _result: Json }
        Returns: boolean
      }
      promo_ai28_take: {
        Args: { _key: string; _owner: string }
        Returns: boolean
      }
      promo_ai29_claim: {
        Args: { _key: string; _owner: string }
        Returns: Json
      }
      promo_ai29_finish: {
        Args: { _key: string; _owner: string; _result: Json }
        Returns: boolean
      }
      promo_ai29_take: {
        Args: { _key: string; _owner: string }
        Returns: boolean
      }
      promo_ai30_claim: {
        Args: { _key: string; _owner: string }
        Returns: Json
      }
      promo_ai30_finish: {
        Args: { _key: string; _owner: string; _result: Json }
        Returns: boolean
      }
      promo_ai30_take: {
        Args: { _key: string; _owner: string }
        Returns: boolean
      }
      promo_cert_claim: { Args: { _contract: string }; Returns: string }
      promo_cert_mark: {
        Args: { _contract: string; _detail?: string; _state: string }
        Returns: string
      }
      promo_cert_reclaim: { Args: { _contract: string }; Returns: string }
      promo_cert_reconcile: {
        Args: { _contract: string; _evidence: string; _proof_sha256: string }
        Returns: string
      }
      promo_cert_status: { Args: { _contract: string }; Returns: Json }
      promo_crm_lookup: { Args: { _reference: string }; Returns: Json }
      promo_current_template: { Args: never; Returns: Json }
      promo_ensure_crm: { Args: { _order: string }; Returns: Json }
      promo_event_classify:
        | { Args: { _customer: string; _payment: string }; Returns: string }
        | {
            Args: { _customer: string; _payment: string; _ref: string }
            Returns: string
          }
      promo_financial_webhook_alert_ack: {
        Args: { _id: number; _note: string }
        Returns: boolean
      }
      promo_financial_webhook_alert_outbox_mark: {
        Args: { _error: string; _id: number; _ok: boolean }
        Returns: boolean
      }
      promo_financial_webhook_alert_outbox_pending: {
        Args: never
        Returns: {
          alert_id: number
          attempts: number
          created_at: string
          detail: string
          id: number
          kind: string
        }[]
      }
      promo_financial_webhook_alerts_open: {
        Args: never
        Returns: {
          detail: string
          event_id: string
          id: number
          kind: string
          last_seen: string
          opened_at: string
        }[]
      }
      promo_financial_webhook_attention: { Args: never; Returns: Json }
      promo_financial_webhook_backlog: {
        Args: never
        Returns: {
          n: number
          oldest_received: string
          scope: string
          status: string
          with_warning: number
        }[]
      }
      promo_financial_webhook_claim: {
        Args: { _lease: string }
        Returns: unknown[]
        SetofOptions: {
          from: "*"
          to: "financial_webhook_router_inbox"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      promo_financial_webhook_effect_manifest: {
        Args: { _event: string }
        Returns: {
          attempt_claimed_at: string
          effect_key: string
          essential: boolean
          ever_ok: boolean
        }[]
      }
      promo_financial_webhook_enqueue: {
        Args: { _event: string; _hash: string; _payload: Json }
        Returns: boolean
      }
      promo_financial_webhook_finish: {
        Args: {
          _error?: string
          _event: string
          _lease: string
          _scope: string
          _state: string
        }
        Returns: boolean
      }
      promo_financial_webhook_heartbeat: {
        Args: { _error: string; _ok: boolean }
        Returns: undefined
      }
      promo_financial_webhook_note: {
        Args: { _event: string; _note: string }
        Returns: boolean
      }
      promo_financial_webhook_reconcile: {
        Args: {
          _attempt_claimed_at: string
          _by: string
          _effects: Json
          _event: string
          _outcome: string
          _scope?: string
        }
        Returns: string
      }
      promo_financial_webhook_record_effects: {
        Args: { _effects: Json; _event: string }
        Returns: number
      }
      promo_financial_webhook_requeue: {
        Args: { _event: string; _note: string; _replay_acknowledged: boolean }
        Returns: boolean
      }
      promo_financial_webhook_status: { Args: never; Returns: Json }
      promo_financial_webhook_watchdog: { Args: never; Returns: number }
      promo_protocol_bytes: {
        Args: { _document: string; _order: string }
        Returns: Json
      }
      promo_protocol_upload: {
        Args: { _order: string; _pdf_base64: string; _protocol: string }
        Returns: Json
      }
      promo_rate_take: { Args: { _key: string }; Returns: boolean }
      promo_state_cas: {
        Args: { _payload: Json; _version: number }
        Returns: boolean
      }
      promo_state_read: { Args: never; Returns: Json }
      promo_weekly_apply_provider_state: {
        Args: {
          _billing: string
          _customer: string
          _payment: string
          _reference: string
          _status: string
          _token: string
          _value_cents: number
        }
        Returns: string
      }
      promo_weekly_attempt_uncertain: {
        Args: { _number: number; _order: string; _owner: string }
        Returns: boolean
      }
      promo_weekly_attempt_watchdog: { Args: never; Returns: number }
      promo_weekly_attention_admin_status: { Args: never; Returns: Json }
      promo_weekly_begin_customer: {
        Args: { _order: string; _profile: string; _reference: string }
        Returns: boolean
      }
      promo_weekly_certifications_read: { Args: never; Returns: Json }
      promo_weekly_classify_effect: {
        Args: { _customer: string; _payment: string }
        Returns: string
      }
      promo_weekly_cron_call: { Args: { _route: string }; Returns: number }
      promo_weekly_customer_attention_note: {
        Args: { _operational_failed?: boolean; _order: string; _result: string }
        Returns: string
      }
      promo_weekly_customer_attention_pending: { Args: never; Returns: Json }
      promo_weekly_customer_attention_status: { Args: never; Returns: Json }
      promo_weekly_customer_intent_watchdog: { Args: never; Returns: number }
      promo_weekly_cycle_claim: { Args: { _owner: string }; Returns: boolean }
      promo_weekly_cycle_finish: {
        Args: { _error: string; _owner: string; _results: Json }
        Returns: boolean
      }
      promo_weekly_cycle_release: { Args: { _owner: string }; Returns: boolean }
      promo_weekly_cycle_renew: { Args: { _owner: string }; Returns: boolean }
      promo_weekly_due_date_complete: {
        Args: { _operation: string; _result: Json }
        Returns: boolean
      }
      promo_weekly_due_date_read: {
        Args: { _operation: string }
        Returns: Json
      }
      promo_weekly_due_date_reserve: { Args: { _record: Json }; Returns: Json }
      promo_weekly_due_date_uncertain: {
        Args: { _operation: string }
        Returns: boolean
      }
      promo_weekly_event_claim: { Args: { _owner: string }; Returns: Json }
      promo_weekly_event_complete: {
        Args: { _event: string; _owner: string; _state: Json; _version: number }
        Returns: boolean
      }
      promo_weekly_event_fail: {
        Args: {
          _error: string
          _event: string
          _owner: string
          _permanent: boolean
        }
        Returns: boolean
      }
      promo_weekly_event_ingest: {
        Args: { _event: string; _payload: Json }
        Returns: boolean
      }
      promo_weekly_fenced_due_date_complete: {
        Args: {
          _operation: string
          _payment: string
          _result: Json
          _token: string
        }
        Returns: boolean
      }
      promo_weekly_fenced_mirror: {
        Args: {
          _number: number
          _order: string
          _payment: string
          _token: string
        }
        Returns: string
      }
      promo_weekly_guard_credential_set: {
        Args: { _token_sha256: string }
        Returns: undefined
      }
      promo_weekly_hmac_consume: {
        Args: { _kid: string; _nonce: string; _ts: number }
        Returns: string
      }
      promo_weekly_installed_release: { Args: never; Returns: Json }
      promo_weekly_invoice_mirror: {
        Args: { _number: number; _order: string }
        Returns: string
      }
      promo_weekly_known_writers_certify: {
        Args: { _expected: Json }
        Returns: Json
      }
      promo_weekly_operational_proof: { Args: never; Returns: Json }
      promo_weekly_operations_status: { Args: never; Returns: Json }
      promo_weekly_owner_alert_ack: {
        Args: { _event: string; _fingerprint: string; _message_id: string }
        Returns: boolean
      }
      promo_weekly_owner_alert_capture: { Args: never; Returns: string }
      promo_weekly_owner_alert_deadman: { Args: never; Returns: boolean }
      promo_weekly_owner_alert_delivery_status: { Args: never; Returns: Json }
      promo_weekly_owner_alert_read: { Args: never; Returns: Json }
      promo_weekly_preflight_facts: {
        Args: { _names: string[] }
        Returns: Json
      }
      promo_weekly_preflight_facts_v2: {
        Args: { _names: string[] }
        Returns: Json
      }
      promo_weekly_profile_link_drift: { Args: never; Returns: Json }
      promo_weekly_register_customer: {
        Args: { _customer: string; _order: string; _profile: string }
        Returns: boolean
      }
      promo_weekly_register_payment: {
        Args: {
          _customer: string
          _number: number
          _order: string
          _payment: string
          _reference: string
        }
        Returns: boolean
      }
      promo_weekly_route_legacy_event: {
        Args: { _payload: Json }
        Returns: string
      }
      promo_weekly_source_guard_observe: {
        Args: { _observed: Json; _token: string }
        Returns: Json
      }
      promo_weekly_source_guard_observe_fresh: {
        Args: {
          _declared_count: number
          _observed: Json
          _read_at: string
          _token: string
        }
        Returns: Json
      }
      promo_weekly_sync_begin: { Args: { _payment: string }; Returns: string }
      promo_weekly_sync_release: {
        Args: { _payment: string; _token: string }
        Returns: boolean
      }
      promo_weekly_sync_valid: {
        Args: { _payment: string; _token: string }
        Returns: boolean
      }
      recalculate_upsell_weights: { Args: never; Returns: Json }
      recheck_cobranca_reentry: { Args: never; Returns: number }
      regua_norm: { Args: { t: string }; Returns: string }
      reserve_fernanda_stt: {
        Args: {
          p_company: string
          p_lease: string
          p_limit_usd: number
          p_source: string
        }
        Returns: boolean
      }
      resolve_contract_user_id: {
        Args: {
          _signatory_cnpj: string
          _signatory_cpf: string
          _signatory_name: string
        }
        Returns: string
      }
      schedule_webmarcas_agent_followups: {
        Args: { p_anchor?: string; p_conversation_id: string }
        Returns: undefined
      }
      sync_intelligence_history: { Args: never; Returns: Json }
      verify_contract_by_hash: {
        Args: { p_hash: string }
        Returns: {
          blockchain_hash: string
          blockchain_network: string
          blockchain_timestamp: string
          blockchain_tx_id: string
          contract_number: string
          signed_at: string
          subject: string
        }[]
      }
      verify_contract_by_id: {
        Args: { p_contract_id: string }
        Returns: {
          blockchain_hash: string
          blockchain_network: string
          blockchain_timestamp: string
          blockchain_tx_id: string
          contract_number: string
          signed_at: string
          subject: string
        }[]
      }
      wm_assign_publicacao_responsavel: {
        Args: { p_publicacao_id: string; p_target_user_id: string }
        Returns: Json
      }
      wm_bot_attempt_for_search: {
        Args: { p_search_id: string }
        Returns: {
          id: string
          lead_id: string
          state: string
        }[]
      }
      wm_bot_begin_attempt: {
        Args: {
          p_lead_id: string
          p_resend_claim_id?: string
          p_search_id?: string
          p_source: string
        }
        Returns: string
      }
      wm_bot_bind_search: {
        Args: { p_attempt_id: string; p_lead_id: string; p_search_id: string }
        Returns: boolean
      }
      wm_bot_latest: {
        Args: { p_lead_ids: string[] }
        Returns: {
          actor_id: string | null
          attempt_order: number
          created_at: string
          endpoint: string | null
          failure_class: string | null
          flow_failed: boolean
          flow_state: string
          http_status: number | null
          id: string
          lead_id: string
          provider_accepted_at: string | null
          resend_claim_id: string | null
          result_code: string | null
          search_id: string | null
          source: string
          state: string
          updated_at: string
        }[]
        SetofOptions: {
          from: "*"
          to: "lead_bot_attempts"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      wm_bot_mark_manual: {
        Args: {
          p_expected_attempt_id?: string
          p_lead_id: string
          p_state: string
        }
        Returns: string
      }
      wm_bot_record_result: {
        Args: {
          p_attempt_id: string
          p_code?: string
          p_event: string
          p_http_status?: number
        }
        Returns: boolean
      }
      wm_classify_weekly_effect: {
        Args: { _contract?: string; _customer?: string; _payment?: string }
        Returns: string
      }
      wm_ensure_rpi_occurrence: {
        Args: { p_entry_id: string }
        Returns: string
      }
      wm_form_admin_health1509: { Args: never; Returns: Json }
      wm_form_admin_page1454: {
        Args: {
          p_before_id?: string
          p_before_time?: string
          p_limit?: number
          p_snapshot?: string
        }
        Returns: Json
      }
      wm_form_admin_period231126: {
        Args: {
          p_before_id?: string
          p_before_time?: string
          p_from?: string
          p_limit?: number
          p_snapshot?: string
          p_to?: string
        }
        Returns: Json
      }
      wm_form_admin_projection1055: {
        Args: { p_limit?: number }
        Returns: {
          acceptance_state: string
          brand_name: string
          business_area: string
          checkout_observed: boolean
          created_at: string
          email: string
          full_name: string
          operation_id: string
          phone: string
          source: string
        }[]
      }
      wm_form_begin_submission1625: {
        Args: {
          p_action: string
          p_contract: string
          p_input: Json
          p_op: string
          p_proof: string
        }
        Returns: string
      }
      wm_form_capture1055: {
        Args: {
          p_checkout?: boolean
          p_input: Json
          p_op: string
          p_proof: string
        }
        Returns: Json
      }
      wm_form_capture1055_bak20261129: {
        Args: {
          p_checkout?: boolean
          p_input: Json
          p_op: string
          p_proof: string
        }
        Returns: Json
      }
      wm_form_normalize_entry1055: { Args: { p: Json }; Returns: Json }
      wm_form_normalize1055: { Args: { p: Json }; Returns: Json }
      wm_form_note1509: { Args: { p_code: string }; Returns: undefined }
      wm_form_observe_producer1055: {
        Args: {
          p_input: Json
          p_lead: string
          p_new_contract: string
          p_op: string
          p_proof: string
        }
        Returns: boolean
      }
      wm_form_prebody1509: { Args: never; Returns: string }
      wm_form_reconcile1625: { Args: { p_contract: string }; Returns: boolean }
      wm_form_signature_event1625: {
        Args: {
          p_contract: string
          p_event_at: string
          p_receipt?: string
          p_source: string
        }
        Returns: boolean
      }
      wm_has_admin_module_permission: {
        Args: { p_action?: string; p_module: string }
        Returns: boolean
      }
      wm_is_promotion_weekly_invoice: {
        Args: { p_id: string }
        Returns: boolean
      }
      wm_link_rpi_occurrence: {
        Args: { p_client_id: string; p_entry_id: string }
        Returns: string
      }
      wm_ordinary_segregated_customer_bind: {
        Args: { _customer: string; _hash: string; _reference: string }
        Returns: boolean
      }
      wm_ordinary_segregated_customer_capture: { Args: never; Returns: Json }
      wm_ordinary_segregated_customer_claim: {
        Args: { _hash: string }
        Returns: Json
      }
      wm_ordinary_segregated_customer_health: { Args: never; Returns: Json }
      wm_process_client_permission: {
        Args: { p_action?: string; p_client: string }
        Returns: boolean
      }
      wm_publicacao_admin_directory: {
        Args: never
        Returns: {
          email: string
          full_name: string
          user_id: string
        }[]
      }
      wm_receiver_capacity_capture: { Args: never; Returns: Json }
      wm_receiver_held_read: { Args: { _limit?: number }; Returns: Json }
      wm_receiver_held_resolve_weekly_done: {
        Args: { _event: string; _hash: string }
        Returns: boolean
      }
      wm_receiver_retain: {
        Args: { _payload: Json; _reason: string }
        Returns: boolean
      }
      wm_receiver2251_begin_effects: {
        Args: { _event: string; _owner: string }
        Returns: boolean
      }
      wm_receiver2251_claim: { Args: { _owner: string }; Returns: Json }
      wm_receiver2251_context: {
        Args: { _event: string; _owner: string }
        Returns: boolean
      }
      wm_receiver2251_effect_begin: {
        Args: { _event: string; _hash: string; _key: string; _owner: string }
        Returns: string
      }
      wm_receiver2251_effect_finish: {
        Args: {
          _event: string
          _key: string
          _owner: string
          _response_hash: string
          _state: string
        }
        Returns: boolean
      }
      wm_receiver2251_finish: {
        Args: {
          _error?: string
          _event: string
          _owner: string
          _state: string
        }
        Returns: boolean
      }
      wm_receiver2251_ingest: { Args: { _payload: Json }; Returns: Json }
      wm_receiver2252_effect_begin: {
        Args: {
          _event: string
          _hash: string
          _key: string
          _owner: string
          _path: string
        }
        Returns: string
      }
      wm_receiver2252_heartbeat: {
        Args: { _event: string; _owner: string }
        Returns: boolean
      }
      wm_receiver2252_scope: {
        Args: {
          _event: string
          _expected?: number
          _owner: string
          _path: string
        }
        Returns: boolean
      }
      wm_receiver2252_seal: {
        Args: { _event: string; _owner: string }
        Returns: boolean
      }
      wm_record_rpi_manual_link: {
        Args: { p_entry_id: string; p_pub_id: string }
        Returns: undefined
      }
      wm_regua_claim_guarded: {
        Args: never
        Returns: {
          agendado_para: string
          claimed_at: string | null
          created_at: string
          erro: string | null
          id: string
          invoice_id: string
          processado_em: string | null
          resultado: Json | null
          status: string
          tentativas: number
          tipo: string
        }[]
        SetofOptions: {
          from: "*"
          to: "cobranca_fila"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      wm_regua_guard_transition: {
        Args: {
          _action: string
          _attempt: number
          _claimed: string
          _id: string
        }
        Returns: boolean
      }
      wm_regua_technical_capture: { Args: never; Returns: Json }
      wm_regua_technical_health: { Args: never; Returns: Json }
      wm_rpi_occurrence_date: {
        Args: { p_entry_date: string; p_upload_id: string }
        Returns: string
      }
      wm_rpi_safe_process: {
        Args: { p_client_id: string; p_hint: string; p_process_number: string }
        Returns: string
      }
      wm_save_admin_permissions_v1: {
        Args: {
          p_expected: Json
          p_mode: string
          p_permissions: Json
          p_user_id: string
        }
        Returns: Json
      }
      wm_update_publicacao: {
        Args: { p_id: string; p_patch: Json }
        Returns: string
      }
      wm_update_publicacoes: {
        Args: { p_ids: string[]; p_patch: Json }
        Returns: number
      }
      wm_update_rpi_entry: {
        Args: { p_entry_id: string; p_patch: Json }
        Returns: string
      }
      wm_weekly_effect_blocked: {
        Args: {
          _customer?: string
          _customer_ref?: string
          _invoice?: string
          _payment?: string
          _ref?: string
        }
        Returns: boolean
      }
      wm_weekly_owner_monitor_configure: {
        Args: {
          _max_age: number
          _proof: string
          _provenance: Json
          _release: string
          _task: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "moderator", "user"],
    },
  },
} as const
