// Pure validation helpers, shared by the API and dependency-free tests.
export const money = value => Math.round((Number(value) + Number.EPSILON) * 100);
export const validMoney = value => typeof value === 'number' && Number.isFinite(value) && value >= 0.01 && value <= 100000000 && Math.abs(value * 100 - Math.round(value * 100)) < 0.0001;
export const validDate = value => {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + 'T00:00:00Z');
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
};
export const validMonth = value => typeof value === 'string' && /^\d{4}-(0[1-9]|1[0-2])$/.test(value);
export const validPassword = value => typeof value === 'string' && value.length >= 8 && Buffer.byteLength(value, 'utf8') <= 72;
