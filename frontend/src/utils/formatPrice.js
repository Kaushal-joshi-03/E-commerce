/**
 * Formats a numeric price into a localized currency string.
 * @param {number|string} price - The raw price value
 * @param {string} currency - The currency code (e.g. 'USD', 'INR', 'EUR', 'GBP')
 * @returns {string} Formatted currency string
 */
export function formatPrice(price, currency = 'USD') {
  const numericPrice = typeof price === 'string' ? parseFloat(price) : Number(price);
  
  if (isNaN(numericPrice)) {
    return '$0.00';
  }

  const localeMap = {
    USD: 'en-US',
    INR: 'en-IN',
    EUR: 'de-DE',
    GBP: 'en-GB',
  };

  const locale = localeMap[currency] || 'en-US';

  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(numericPrice);
  } catch {
    return `$${numericPrice.toFixed(2)}`;
  }
}

/**
 * Calculates percentage discount between original and discounted price.
 */
export function calculateDiscount(originalPrice, salePrice) {
  const orig = Number(originalPrice);
  const sale = Number(salePrice);
  if (!orig || !sale || orig <= sale) return 0;
  return Math.round(((orig - sale) / orig) * 100);
}
