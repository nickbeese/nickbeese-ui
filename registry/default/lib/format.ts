/**
 * Number formatting for dashboards. One place, so every tile, axis and table agrees.
 * Uses Intl, so the user's locale decides separators. Pass `locale` to pin it.
 */

/** 1284 -> "1,284" */
export function formatNumber(value: number, options: Intl.NumberFormatOptions = {}, locale?: string) {
  return new Intl.NumberFormat(locale, { maximumFractionDigits: 1, ...options }).format(value)
}

/** 12900 -> "12.9K", 4200000 -> "4.2M". Values under 10,000 stay in full. */
export function formatCompact(value: number, locale?: string) {
  if (Math.abs(value) < 10_000) return formatNumber(value, {}, locale)
  return new Intl.NumberFormat(locale, { notation: "compact", maximumFractionDigits: 1 }).format(value)
}

/** 0.123 -> "12.3%" */
export function formatPercent(ratio: number, digits = 1, locale?: string) {
  return new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: digits }).format(ratio)
}

/** 4200 -> "£4,200". Currency defaults to GBP. */
export function formatCurrency(value: number, currency = "GBP", locale?: string) {
  return new Intl.NumberFormat(locale, { style: "currency", currency, maximumFractionDigits: Math.abs(value) < 100 ? 2 : 0 }).format(value)
}

/** Signed change: 18 -> "+18", -3.5 -> "−3.5" (true minus sign). */
export function formatSigned(value: number, format: (n: number) => string = (n) => formatNumber(n)) {
  if (value === 0) return format(0)
  return `${value > 0 ? "+" : "\u2212"}${format(Math.abs(value))}`
}

/** 432 minutes -> "7h 12m" */
export function formatMinutes(minutes: number) {
  const m = Math.round(Math.abs(minutes))
  const h = Math.floor(m / 60)
  const rest = m % 60
  const sign = minutes < 0 ? "\u2212" : ""
  if (!h) return `${sign}${rest}m`
  return `${sign}${h}h${rest ? ` ${rest}m` : ""}`
}
