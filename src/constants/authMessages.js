import { PASSWORD_MIN_LENGTH, NICKNAME_MIN_LENGTH, NICKNAME_MAX_LENGTH } from './auth';

export const AUTH_ERRORS = {
  EMAIL_REQUIRED: 'Email is required.',
  EMAIL_INVALID: 'Enter a valid email address.',
  EMAIL_TAKEN: 'This email is already in use.',

  NICKNAME_REQUIRED: 'Nickname is required.',
  NICKNAME_LENGTH: `Nickname must be ${NICKNAME_MIN_LENGTH}-${NICKNAME_MAX_LENGTH} characters long.`,
  NICKNAME_INVALID: 'Nickname can contain only letters, digits and underscores.',

  PASSWORD_REQUIRED: 'Password is required.',
  PASSWORD_MIN_LENGTH: `Password must be at least ${PASSWORD_MIN_LENGTH} characters long.`,
  PASSWORD_UPPERCASE: 'Password must contain an uppercase letter.',
  PASSWORD_LOWERCASE: 'Password must contain a lowercase letter.',
  PASSWORD_DIGIT: 'Password must contain a digit.',
  PASSWORD_SPECIAL: 'Password must contain a special character.',

  CONFIRM_PASSWORD_REQUIRED: 'Please repeat your password.',
  PASSWORDS_MISMATCH: 'Passwords do not match.',

  INVALID_CREDENTIALS: 'Incorrect email or password.',
};

export const AUTH_SUCCESS = {
  REGISTERED: 'Registered successfully!',
};

// Подсказка под полем пароля на странице регистрации
export const PASSWORD_REQUIREMENTS = [
  `At least ${PASSWORD_MIN_LENGTH} characters`,
  'One uppercase letter',
  'One lowercase letter',
  'One digit',
  'One special character (e.g. !@#$%)',
];