// Promo codes are stored uppercase, as the marketing team creates them.
export const PROMO_CODES = { WELCOME10: 10, AUTUMN15: 15, WINTER20: 20 };

export function applyPromo(code, subtotal) {
  const percent = PROMO_CODES[code.trim().toUpperCase()];
  if (!percent) return { ok: false, message: 'This code is not valid', total: subtotal };
  const discount = Math.round(subtotal * percent) / 100;
  return { ok: true, message: `−${percent}% applied`, total: Math.round((subtotal - discount) * 100) / 100 };
}
