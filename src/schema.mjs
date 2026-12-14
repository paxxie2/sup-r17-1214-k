export const formatCents = (n) =>
  String(Math.floor(n / 100)) + '.' + String(n % 100).padStart(2, '0');
