const MIN_WORKING_DAYS = 2;
const MAX_WORKING_DAYS = 4;

// Weekends are skipped by counting only Mon–Fri; the start day itself is not counted.
export function addWorkingDays(from, days) {
  const d = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  let left = days;
  while (left > 0) {
    d.setDate(d.getDate() + 1);
    const dow = d.getDay();
    if (dow !== 0 && dow !== 6) left--;
  }
  return d;
}

const fmt = (d) => d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });

export function estimatedDelivery(today = new Date()) {
  const from = addWorkingDays(today, MIN_WORKING_DAYS);
  const to = addWorkingDays(today, MAX_WORKING_DAYS);
  return { from, to, text: `${fmt(from)} – ${fmt(to)}` };
}
