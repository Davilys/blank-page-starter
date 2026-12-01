// Regras compartilhadas com a emissão, sem dependências de rede.
export { calcAnnuityDueDate, campaignStartDate, mergeSettings, settingsForExercise } from '../../supabase/functions/annuity/rules';

export function todaySaoPaulo(d: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
}

export const fmtBR = (iso?: string | null) => {
  if (!iso) return "—";
  const [y, m, d] = iso.slice(0, 10).split("-");
  return `${d}/${m}/${y}`;
};
