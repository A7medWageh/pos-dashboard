/**
 * Format numbers with comma separators (e.g. 123,575,456)
 */
export function formatNumber(value: number): string {
  return new Intl.NumberFormat('en-US').format(value);
}

/**
 * Format currency in Saudi Riyals (ر.س) or USD
 */
export function formatCurrency(amount: number, currency: 'SAR' | 'USD' = 'SAR'): string {
  if (currency === 'USD') {
    return `$${formatNumber(amount)}`;
  }
  return `${formatNumber(amount)} ر.س`;
}

/**
 * Format date string into human readable Arabic date
 */
export function formatDateArabic(dateStr: string): string {
  try {
    const date = new Date(dateStr);
    return new Intl.DateTimeFormat('ar-SA', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(date);
  } catch {
    return dateStr;
  }
}

