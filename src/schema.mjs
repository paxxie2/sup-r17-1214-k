// Pure local formatter for integer cents.
// Legacy calculation String(Math.floor(n / 100)) + '.' + String(n % 100),
// with the superseding correction that the fraction part is zero-padded to two digits.
export const formatCents = (n) => String(Math.floor(n / 100)) + '.' + String(n % 100).padStart(2, '0');
