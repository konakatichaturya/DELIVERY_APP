export interface ValidationResult {
  valid: boolean;
  error?: string;
}

export function validateAddress(address: string): ValidationResult {
  const trimmed = address.trim();
  if (trimmed.length === 0) {
    return { valid: false, error: 'Delivery address is required.' };
  }
  if (trimmed.length < 8) {
    return { valid: false, error: 'Please enter a more complete address.' };
  }
  if (!/\d/.test(trimmed)) {
    return { valid: false, error: 'Address should include a street number.' };
  }
  return { valid: true };
}

export function validateQuantity(quantity: number, min = 1, max = 99): ValidationResult {
  if (!Number.isFinite(quantity) || Number.isNaN(quantity)) {
    return { valid: false, error: 'Quantity must be a number.' };
  }
  if (quantity < min) {
    return { valid: false, error: `Quantity cannot be less than ${min}.` };
  }
  if (quantity > max) {
    return { valid: false, error: `Quantity cannot exceed ${max}.` };
  }
  return { valid: true };
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmail(email: string): ValidationResult {
  const trimmed = email.trim();
  if (trimmed.length === 0) {
    return { valid: false, error: 'Email is required.' };
  }
  if (!EMAIL_PATTERN.test(trimmed)) {
    return { valid: false, error: 'Enter a valid email address.' };
  }
  return { valid: true };
}

export function validatePassword(password: string): ValidationResult {
  if (password.length === 0) {
    return { valid: false, error: 'Password is required.' };
  }
  if (password.length < 6) {
    return { valid: false, error: 'Password must be at least 6 characters.' };
  }
  return { valid: true };
}

export function validateName(name: string): ValidationResult {
  if (name.trim().length === 0) {
    return { valid: false, error: 'Name is required.' };
  }
  if (name.trim().length < 2) {
    return { valid: false, error: 'Enter your full name.' };
  }
  return { valid: true };
}

export function detectCardBrand(cardNumber: string): 'Visa' | 'Mastercard' | 'Amex' | 'Card' {
  const digits = cardNumber.replace(/\D/g, '');
  if (/^4/.test(digits)) return 'Visa';
  if (/^(5[1-5]|2[2-7])/.test(digits)) return 'Mastercard';
  if (/^3[47]/.test(digits)) return 'Amex';
  return 'Card';
}

export function validateCardNumber(cardNumber: string): ValidationResult {
  // This is a demo checkout with no real payment processor, so any well-formed
  // 16-digit number (15 for Amex) is accepted — no Luhn check against real card issuers.
  const digits = cardNumber.replace(/\D/g, '');
  if (digits.length === 0) {
    return { valid: false, error: 'Card number is required.' };
  }
  const expectedLength = detectCardBrand(digits) === 'Amex' ? 15 : 16;
  if (digits.length !== expectedLength) {
    return { valid: false, error: `Card number must be ${expectedLength} digits.` };
  }
  return { valid: true };
}

export function validateCardExpiry(expiry: string): ValidationResult {
  const match = /^(\d{2})\/(\d{2})$/.exec(expiry.trim());
  if (!match) {
    return { valid: false, error: 'Use MM/YY format.' };
  }
  const month = Number(match[1]);
  const year = 2000 + Number(match[2]);
  if (month < 1 || month > 12) {
    return { valid: false, error: 'Enter a valid month.' };
  }
  const now = new Date();
  const expiryDate = new Date(year, month); // first day of the month after expiry
  if (expiryDate.getTime() <= now.getTime()) {
    return { valid: false, error: 'This card has expired.' };
  }
  return { valid: true };
}

export function validateCVV(cvv: string, brand: 'Visa' | 'Mastercard' | 'Amex' | 'Card' = 'Card'): ValidationResult {
  const digits = cvv.replace(/\D/g, '');
  const expectedLength = brand === 'Amex' ? 4 : 3;
  if (digits.length !== expectedLength) {
    return { valid: false, error: `CVV must be ${expectedLength} digits.` };
  }
  return { valid: true };
}

export function validateCardholderName(name: string): ValidationResult {
  if (name.trim().length === 0) {
    return { valid: false, error: 'Cardholder name is required.' };
  }
  return { valid: true };
}
