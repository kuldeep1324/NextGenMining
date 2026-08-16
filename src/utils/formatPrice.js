export function formatPrice(price, currency = 'INR') {
  if (!price || price === 0) return 'Contact for Price';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(price);
}

export function formatHashrate(hashrate) {
  return hashrate || 'N/A';
}

export function formatPower(watts) {
  if (!watts) return 'N/A';
  return `${watts}W`;
}

export function truncateText(text, maxLength = 100) {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + '...';
}
