function formatISODate(date) {
  const d = new Date(date);
  const year = d.getUTCFullYear();
  const month = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function addDays(date, days) {
  const d = new Date(date);
  d.setUTCDate(d.getUTCDate() + days);
  return d;
}

function daysBetween(start, end) {
  const msPerDay = 86_400_000;
  const s = new Date(formatISODate(start)).getTime();
  const e = new Date(formatISODate(end)).getTime();
  return Math.round((e - s) / msPerDay);
}

function isWeekend(date) {
  const day = new Date(date).getUTCDay();
  return day === 0 || day === 6;
}

if (require.main === module) {
  console.log(formatISODate('2026-12-31'), daysBetween('2026-01-01', '2026-12-31'));
}

module.exports = { formatISODate, addDays, daysBetween, isWeekend };
