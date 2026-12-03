import { describe, expect, it } from 'vitest';
import { cleanPhone, isValidEmail, isValidPhone } from './form-rules';

describe('phone field', () => {
  it('keeps only digits and a leading plus', () => {
    expect(cleanPhone('sadas')).toBe('');
    expect(cleanPhone('+60 12-345 6789')).toBe('+60123456789');
    expect(cleanPhone('012a345+67')).toBe('01234567');
  });

  it('needs 7 to 15 digits', () => {
    expect(isValidPhone('+60123456789')).toBe(true);
    expect(isValidPhone('1234567')).toBe(true);
    expect(isValidPhone('123456')).toBe(false);
    expect(isValidPhone('1234567890123456')).toBe(false);
    expect(isValidPhone('abc')).toBe(false);
  });
});

describe('email field', () => {
  it('needs a name, an @ and a domain with a dot', () => {
    expect(isValidEmail('ali@example.com')).toBe(true);
    expect(isValidEmail(' ali.b@mail.example.my ')).toBe(true);
    for (const bad of ['ali', 'ali@', 'ali@example', '@example.com', 'a li@example.com', 'ali@@example.com', 'ali@example.c']) {
      expect(isValidEmail(bad)).toBe(false);
    }
  });
});
