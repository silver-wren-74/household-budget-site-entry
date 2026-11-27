// format.js — small display helpers shared by every view: money, percentages and dates.
// One job: turn the numbers in data.js into the strings a person reads.

// Whole dollars for plan figures: 1850 -> "$1,850".
export function money(n) {
  const sign = n < 0 ? '-' : '';
  return sign + '$' + Math.abs(Math.round(n)).toLocaleString('en-US');
}

// Cents for the transaction ledger: -84.2 -> "-$84.20".
export function moneyExact(n) {
  const sign = n < 0 ? '-' : '';
  return sign + '$' + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// A share as a whole percentage: share(590, 6850) -> "9%".
export function share(part, whole) {
  if (!whole) return '0%';
  return Math.round((part / whole) * 100) + '%';
}

// The same share as a number, for bars and chart geometry.
export function shareNum(part, whole) {
  if (!whole) return 0;
  return (part / whole) * 100;
}

// '2026-11' -> 'November 2026'.
const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
  'August', 'September', 'October', 'November', 'December'];
export function monthLabel(key) {
  const [year, month] = key.split('-').map(Number);
  return MONTH_NAMES[month - 1] + ' ' + year;
}

// Adds whole months to a 'YYYY-MM' key and labels the result: ('2026-11', 14) -> 'January 2028'.
// Used for goal finish lines, so a projection always names a real month.
export function monthAfter(key, count) {
  const [year, month] = key.split('-').map(Number);
  const idx = (month - 1) + count;
  return MONTH_NAMES[idx % 12] + ' ' + (year + Math.floor(idx / 12));
}

// Months needed to cover a remaining amount at a monthly pace, rounded up.
export function monthsToCover(remaining, perMonth) {
  if (remaining <= 0) return 0;
  if (perMonth <= 0) return Infinity;
  return Math.ceil(remaining / perMonth);
}
