import { describe, it, expect } from "vitest";
import { calcAnnuityDueDate, campaignStartDate, todaySaoPaulo } from "./annuity";
import { annuityBatchSize, annuitySender, buildAnnuityEmail, mergeSettings, settingsForExercise, validateSettings } from '../../supabase/functions/annuity/rules';

describe("vencimento da anuidade (D+5, sex/sáb/dom → segunda)", () => {
  const cases: [string, string][] = [
    ["2026-12-10", "2026-12-15"], ["2026-12-11", "2026-12-16"], ["2026-12-12", "2026-12-17"],
    ["2026-12-13", "2026-12-21"], ["2026-12-14", "2026-12-21"], ["2026-12-15", "2026-12-21"],
    ["2026-12-16", "2026-12-21"],
  ];
  it.each(cases)("emissão %s → %s", (e, v) => expect(calcAnnuityDueDate(e)).toBe(v));
  it("virada de ano", () => {
    expect(calcAnnuityDueDate("2026-12-28")).toBe("2027-01-04"); // 02/01 sábado → segunda 04
    expect(calcAnnuityDueDate("2026-12-29")).toBe("2027-01-04"); // 03/01 domingo
  });
  it("dias configuráveis e ajuste desligado", () => {
    expect(calcAnnuityDueDate("2026-12-10", 3)).toBe("2026-12-14"); // 13 domingo → 14
    expect(calcAnnuityDueDate("2026-12-13", 5, false)).toBe("2026-12-18");
  });
  it("virada de mês", () => expect(calcAnnuityDueDate("2027-11-27")).toBe("2027-12-02"));
  it("início dinâmico por exercício", () => {
    expect(campaignStartDate(2026)).toBe("2026-12-10");
    expect(campaignStartDate(2028)).toBe("2028-12-10");
  });
  it("perto da meia-noite usa data de São Paulo", () => {
    expect(todaySaoPaulo(new Date("2026-12-11T02:30:00Z"))).toBe("2026-12-10");
  });
});

describe('configurações de anuidade solicitadas', () => {
  it('0 significa ilimitado, sem produzir um lote vazio', () => {
    expect(mergeSettings({ daily_limit: 0 }).daily_limit).toBe(0);
    expect(annuityBatchSize(0)).toBe(10);
  });
  it.each([1, 50, 200])('preserva o limite numérico %s', (limit) => {
    expect(mergeSettings({ daily_limit: limit }).daily_limit).toBe(limit);
    expect(annuityBatchSize(limit)).toBe(Math.min(10, limit));
  });
  it('data fixa ignora dias após emissão e ajuste para segunda', () => {
    expect(calcAnnuityDueDate('2026-12-02', 5, true, '2026-12-11')).toBe('2026-12-11');
    expect(calcAnnuityDueDate('2026-12-05', 30, true, '2026-12-10')).toBe('2026-12-10');
  });
  it('data vazia preserva D+5 e segunda-feira', () => {
    expect(calcAnnuityDueDate('2026-12-13', 5, true, null)).toBe('2026-12-21');
  });
  it('padrão 2026 começa em 02/12 às 09h', () => {
    const s = settingsForExercise({ start_day: 10, daily_limit: 200 }, 2026);
    expect(campaignStartDate(2026, s)).toBe('2026-12-02');
    expect(s.daily_hour).toBe(9);
  });
  it('padrão 2026 usa ilimitado, R$398 e vencimento 10/12', () => {
    const s = settingsForExercise({}, 2026);
    expect(s.daily_limit).toBe(0);
    expect(s.amount_cents).toBe(39800);
    expect(s.fixed_due_date).toBe('2026-12-10');
  });
  it('outros exercícios não herdam a data fixa de 2026', () => {
    const s = settingsForExercise({}, 2027);
    expect(s.fixed_due_date).toBeNull();
    expect(s.daily_limit).toBe(200);
    expect(campaignStartDate(2027, s)).toBe('2027-12-10');
  });
  it('edição salva do modelo prevalece sobre o preset', () => {
    const s = settingsForExercise({ preset_2026_applied: true, fixed_due_date: null, start_day: 4, daily_limit: 25 }, 2026);
    expect(s.fixed_due_date).toBeNull();
    expect(s.start_day).toBe(4);
    expect(s.daily_limit).toBe(25);
  });
  it('preserva o modelo de e-mail configurado ao aplicar o padrão 2026', () => {
    const before = mergeSettings({ email_body_tpl: 'Olá, {{nome_cliente}}!\n{{data_vencimento}}\n{{botao_boleto}}' });
    const after = settingsForExercise(before, 2026);
    expect(after.email_body_tpl).toBe(before.email_body_tpl);
    expect(after.email_subject_tpl).toBe(before.email_subject_tpl);
    expect(after.email_footer).toBe(before.email_footer);
  });
  it('variável de vencimento usa a data fixa efetiva', () => {
    const s = settingsForExercise({}, 2026);
    const mail = buildAnnuityEmail(s, { exercicio: 2026, nome: 'Cliente', periodo: 'Exercício 2026',
      vencimento: calcAnnuityDueDate('2026-12-02', s.due_days, s.weekend_shift, s.fixed_due_date),
      link: 'https://www.asaas.com/i/exemplo', valorCents: 39800 });
    expect(mail.text).toContain('10/12/2026');
    expect(mail.html).toContain('10/12/2026');
  });
  it('remetente de anuidade é ola@webmarcas.net', () => {
    expect(annuitySender(mergeSettings({ sender_name: 'WebMarcas' }))).toBe('WebMarcas <ola@webmarcas.net>');
  });
  it('rejeita data fixa inexistente', () => {
    expect(validateSettings(mergeSettings({ fixed_due_date: '2026-02-30' }))).toContain('Data de vencimento fixa inválida.');
  });
});
