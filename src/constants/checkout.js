export const CARD_NUMBER_LENGTH = 16;
export const CVC_LENGTH = 3;
export const PAYMENT_DELAY_MS = 900;

export const CHECKOUT_ERRORS = {
  NAME_REQUIRED: 'Name on card is required.',
  NAME_INVALID: 'Enter the name as it appears on the card.',
  NUMBER_REQUIRED: 'Card number is required.',
  NUMBER_INVALID: `Card number must contain ${CARD_NUMBER_LENGTH} digits.`,
  EXPIRY_REQUIRED: 'Expiry date is required.',
  EXPIRY_INVALID: 'Enter a valid date in MM/YY format.',
  EXPIRY_PAST: 'This card has expired.',
  CVC_REQUIRED: 'CVC is required.',
  CVC_INVALID: `CVC must contain ${CVC_LENGTH} digits.`,
};