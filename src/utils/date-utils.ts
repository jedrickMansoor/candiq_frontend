type DateValue = Date | string | number | null | undefined;

function parseDate(value: DateValue): Date | null {
  if (value == null) return null;

  let date: Date;
  if (value instanceof Date) {
    date = new Date(value.getTime());
  } else if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)) {
    const [year, month, day] = value.split('-').map(Number);
    date = new Date(year, month - 1, day);
  } else {
    date = new Date(value);
  }

  return Number.isNaN(date.getTime()) ? null : date;
}

export function formatDate(value: DateValue): string {
  const date = parseDate(value);
  if (!date) return 'Not provided';

  const today = new Date();
  const dateDay = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const todayDay = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const dayDifference = Math.round(
    (todayDay.getTime() - dateDay.getTime()) / (24 * 60 * 60 * 1000),
  );

  if (dayDifference === 0) return 'Today';
  if (dayDifference === 1) return 'Yesterday';

  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

export function formatDateAndTime(value: DateValue): string {
  const date = parseDate(value);
  if (!date) return 'Not provided';

  const elapsedMilliseconds = Date.now() - date.getTime();
  if (elapsedMilliseconds < 0) return formatDate(date);

  const elapsedMinutes = Math.floor(elapsedMilliseconds / (60 * 1000));
  if (elapsedMinutes < 1) return 'Just now';
  if (elapsedMinutes < 60) return `${elapsedMinutes} min ago`;

  const elapsedHours = Math.floor(elapsedMinutes / 60);
  if (elapsedHours < 24) return `${elapsedHours} hr ago`;

  const elapsedDays = Math.floor(elapsedHours / 24);
  if (elapsedDays < 7) return `${elapsedDays} ${elapsedDays === 1 ? 'day' : 'days'} ago`;
  if (elapsedDays <= 28) {
    const elapsedWeeks = Math.floor(elapsedDays / 7);
    return `${elapsedWeeks} ${elapsedWeeks === 1 ? 'week' : 'weeks'} ago`;
  }

  const now = new Date();
  let elapsedMonths =
    (now.getFullYear() - date.getFullYear()) * 12 +
    now.getMonth() - date.getMonth();
  if (now.getDate() < date.getDate()) elapsedMonths -= 1;
  elapsedMonths = Math.max(1, elapsedMonths);

  if (elapsedMonths < 12) {
    return `${elapsedMonths} ${elapsedMonths === 1 ? 'month' : 'months'} ago`;
  }

  const elapsedYears = Math.floor(elapsedMonths / 12);
  return `${elapsedYears} ${elapsedYears === 1 ? 'year' : 'years'} ago`;
}
