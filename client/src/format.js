export const formatCurrency = (n) =>
  '₱' + Number(n || 0).toLocaleString('en-PH', { minimumFractionDigits: 0, maximumFractionDigits: 0 });

const monthDate = (ym) => {
  const [y, m] = ym.split('-');
  return new Date(Number(y), Number(m) - 1, 1);
};

export const formatMonthLabel = (ym) =>
  ym ? monthDate(ym).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : '';

export const formatShortMonth = (ym) =>
  ym ? monthDate(ym).toLocaleDateString('en-US', { month: 'short' }) : '';

export const formatShortMonthYear = (ym) =>
  ym ? `${formatShortMonth(ym)} '${ym.slice(2, 4)}` : '';

export const formatDate = (d) => {
  if (!d) return '';
  const date = new Date(`${d}T00:00:00`);
  return Number.isNaN(date.getTime())
    ? d
    : date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};

export const initials = (name = '') =>
  name
    .split(' ')
    .filter(Boolean)
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

export function timeAgo(iso) {
  const then = new Date(iso);
  if (Number.isNaN(then.getTime())) return '';
  const now = new Date();
  const mins = Math.floor((now - then) / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins} min ago`;
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const dayDiff = Math.round((startOfToday - new Date(then.getFullYear(), then.getMonth(), then.getDate())) / 86400000);
  if (dayDiff <= 0) return `${Math.floor(mins / 60)} hr ago`;
  if (dayDiff === 1) return 'Yesterday';
  return then.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}
