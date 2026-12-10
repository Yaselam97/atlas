export function nextCycles(now = new Date()) {
  const d = now.getDate(), m = now.getMonth(), y = now.getFullYear()
  const cycles = d < 4
    ? [new Date(y, m, 5), new Date(y, m, 20)]
    : d < 19
      ? [new Date(y, m, 20), new Date(y, m + 1, 5)]
      : [new Date(y, m + 1, 5), new Date(y, m + 1, 20)]
  return cycles.map(dt => ({
    date: dt,
    days: Math.max(0, Math.ceil((dt.getTime() - now.getTime()) / 86400000)),
  }))
}

const LOCALE_MAP = { fr: 'fr-FR', it: 'it-IT', en: 'en-GB', es: 'es-ES', ar: 'ar-MA' }
export function formatCycleDate(date, lang) {
  return date.toLocaleDateString(LOCALE_MAP[lang] || 'fr-FR', { day: 'numeric', month: 'long' })
}