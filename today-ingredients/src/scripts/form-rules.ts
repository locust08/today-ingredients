/** Field rules shared by the enquiry form (BugHerd #32: numbers only in phone, valid email). */
export function cleanPhone(value: string): string {
  const digits = value.replace(/\D/g, '');
  return value.trimStart().startsWith('+') ? `+${digits}` : digits;
}

export const isValidPhone = (value: string) => /^\+?\d{7,15}$/.test(value.trim());

export const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
