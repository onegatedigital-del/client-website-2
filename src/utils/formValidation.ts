export function formatPhoneNumber(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 10);
  if (digits.length === 0) return '';
  if (digits.length <= 3) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

export function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length === 10;
}

export function isValidEmail(email: string): boolean {
  const trimmed = email.trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

export function validateRequiredText(value: string, label: string): string {
  if (!value.trim()) {
    return `${label} is required.`;
  }
  return '';
}

export function validateEmailField(value: string): string {
  if (!value.trim()) {
    return 'Email address is required.';
  }
  if (!isValidEmail(value)) {
    return 'Please enter a valid email address (for example, name@domain.com).';
  }
  return '';
}

export function validatePhoneField(value: string, required = true): string {
  if (!value.trim()) {
    return required ? 'Phone number is required.' : '';
  }
  if (!isValidPhone(value)) {
    return 'Please enter a complete 10-digit phone number.';
  }
  return '';
}
