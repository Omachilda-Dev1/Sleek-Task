const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DAY = 24 * 60 * 60 * 1000;

function parse(dateStr) {
  return new Date(dateStr + 'T00:00:00');
}

function startOfToday() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

export function formatDate(dateStr) {
  if (!dateStr) return null;
  const d = parse(dateStr);
  const sameYear = d.getFullYear() === new Date().getFullYear();
  return `${MONTHS[d.getMonth()]} ${d.getDate()}${sameYear ? '' : ` ${d.getFullYear()}`}`;
}

/** Whole days from today until the due date (negative when past). */
export function daysUntil(dateStr) {
  if (!dateStr) return null;
  return Math.round((parse(dateStr) - startOfToday()) / DAY);
}

export function isOverdue(dateStr) {
  const d = daysUntil(dateStr);
  return d !== null && d < 0;
}

export function isDueWithin(dateStr, days) {
  const d = daysUntil(dateStr);
  return d !== null && d >= 0 && d <= days;
}

export function describeDue(dateStr) {
  const d = daysUntil(dateStr);
  if (d === null) return '';
  if (d === 0) return 'Due today';
  if (d === 1) return 'Due tomorrow';
  if (d === -1) return 'Overdue by 1 day';
  if (d < 0) return `Overdue by ${-d} days`;
  return `Due in ${d} days`;
}

export function timeAgo(ms) {
  const s = Math.round((Date.now() - ms) / 1000);
  if (s < 45) return 'just now';
  const m = Math.round(s / 60);
  if (m < 60) return `${m}m ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.round(h / 24);
  if (d < 30) return `${d}d ago`;
  const dt = new Date(ms);
  return `${MONTHS[dt.getMonth()]} ${dt.getDate()}`;
}

export function shortDate(ms) {
  const d = new Date(ms);
  return `${MONTHS[d.getMonth()]} ${String(d.getDate()).padStart(2, '0')}`;
}
