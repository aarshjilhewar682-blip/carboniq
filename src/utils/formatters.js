export function formatNumber(value, decimals = 0) {
  if (!Number.isFinite(value)) return '0';
  return value.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function formatTons(tons) {
  return formatNumber(tons, 2);
}

export function formatKg(kg) {
  return `${formatNumber(Math.round(kg))} kg`;
}

export function formatCurrency(amount, currency = 'INR') {
  const safeAmount = Math.max(0, Math.round(amount));
  if (currency === 'USD') {
    return `$${safeAmount.toLocaleString('en-US')}`;
  }
  return `₹${safeAmount.toLocaleString('en-IN')}`;
}

export function convertDistance(value, fromUnit, toUnit) {
  if (fromUnit === toUnit) return value;
  const num = Number(value) || 0;
  if (fromUnit === 'metric' && toUnit === 'imperial') {
    return Math.round(num / 1.60934);
  }
  return Math.round(num * 1.60934);
}
