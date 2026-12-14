import {
  CARD_NUMBER_LENGTH,
  CHECKOUT_ERRORS,
  CVC_LENGTH,
} from '../constants/checkout';

export function formatCardNumber(value) {
  return value
    .replace(/\D/g, '')
    .slice(0, CARD_NUMBER_LENGTH)
    .replace(/(.{4})/g, '$1 ')
    .trim();
}

export function formatExpiry(value) {
  const digits = value.replace(/\D/g, '').slice(0, 4);
  if (digits.length < 3) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

export function formatCvc(value) {
  return value.replace(/\D/g, '').slice(0, CVC_LENGTH);
}

export function validateCardName(value) {
  const name = value.trim();
  if (!name) return CHECKOUT_ERRORS.NAME_REQUIRED;
  if (name.length < 2 || !/^[\p{L}\s.'-]+$/u.test(name)) return CHECKOUT_ERRORS.NAME_INVALID;
  return '';
}

export function validateCardNumber(value) {
  const digits = value.replace(/\D/g, '');
  if (!digits) return CHECKOUT_ERRORS.NUMBER_REQUIRED;
  if (digits.length !== CARD_NUMBER_LENGTH) return CHECKOUT_ERRORS.NUMBER_INVALID;
  return '';
}

export function validateExpiry(value) {
  if (!value) return CHECKOUT_ERRORS.EXPIRY_REQUIRED;
  const match = value.match(/^(\d{2})\/(\d{2})$/);
  if (!match) return CHECKOUT_ERRORS.EXPIRY_INVALID;

  const month = Number(match[1]);
  const year = 2000 + Number(match[2]);
  if (month < 1 || month > 12) return CHECKOUT_ERRORS.EXPIRY_INVALID;

  const now = new Date();
  const isPast = year < now.getFullYear()
    || (year === now.getFullYear() && month < now.getMonth() + 1);
  return isPast ? CHECKOUT_ERRORS.EXPIRY_PAST : '';
}

export function validateCvc(value) {
  if (!value) return CHECKOUT_ERRORS.CVC_REQUIRED;
  if (value.length !== CVC_LENGTH) return CHECKOUT_ERRORS.CVC_INVALID;
  return '';
}

export function validateCheckoutForm({ name, number, expiry, cvc }) {
  const errors = {
    name: validateCardName(name),
    number: validateCardNumber(number),
    expiry: validateExpiry(expiry),
    cvc: validateCvc(cvc),
  };
  return Object.fromEntries(Object.entries(errors).filter(([, text]) => text));
}