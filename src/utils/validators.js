import {
  PASSWORD_MIN_LENGTH,
  NICKNAME_MIN_LENGTH,
  NICKNAME_MAX_LENGTH,
} from '../constants/auth';
import { AUTH_ERRORS } from '../constants/authMessages';
import {
  NAME_MIN_LENGTH,
  MESSAGE_MIN_LENGTH,
  MESSAGE_MAX_LENGTH,
} from '../constants/contact';
import { CONTACT_ERRORS } from '../constants/contactMessages';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const NICKNAME_REGEX = /^[A-Za-z0-9_]+$/;

export function validateEmail(value) {
  const email = value.trim();
  if (!email) return AUTH_ERRORS.EMAIL_REQUIRED;
  if (!EMAIL_REGEX.test(email)) return AUTH_ERRORS.EMAIL_INVALID;
  return '';
}

export function validateNickname(value) {
  const nickname = value.trim();
  if (!nickname) return AUTH_ERRORS.NICKNAME_REQUIRED;
  if (nickname.length < NICKNAME_MIN_LENGTH || nickname.length > NICKNAME_MAX_LENGTH) {
    return AUTH_ERRORS.NICKNAME_LENGTH;
  }
  if (!NICKNAME_REGEX.test(nickname)) return AUTH_ERRORS.NICKNAME_INVALID;
  return '';
}

export function validatePassword(value) {
  if (!value) return AUTH_ERRORS.PASSWORD_REQUIRED;
  if (value.length < PASSWORD_MIN_LENGTH) return AUTH_ERRORS.PASSWORD_MIN_LENGTH;
  if (!/[A-Z]/.test(value)) return AUTH_ERRORS.PASSWORD_UPPERCASE;
  if (!/[a-z]/.test(value)) return AUTH_ERRORS.PASSWORD_LOWERCASE;
  if (!/[0-9]/.test(value)) return AUTH_ERRORS.PASSWORD_DIGIT;
  if (!/[^A-Za-z0-9]/.test(value)) return AUTH_ERRORS.PASSWORD_SPECIAL;
  return '';
}

export function validateConfirmPassword(password, confirmPassword) {
  if (!confirmPassword) return AUTH_ERRORS.CONFIRM_PASSWORD_REQUIRED;
  if (password !== confirmPassword) return AUTH_ERRORS.PASSWORDS_MISMATCH;
  return '';
}

// Возвращает объект ошибок. Пустой объект = форма валидна
export function validateRegisterForm({ email, nickname, password, confirmPassword }) {
  const errors = {
    email: validateEmail(email),
    nickname: validateNickname(nickname),
    password: validatePassword(password),
    confirmPassword: validateConfirmPassword(password, confirmPassword),
  };
  return Object.fromEntries(Object.entries(errors).filter(([, message]) => message));
}

// При входе формат пароля не проверяем, только что поле заполнено
export function validateLoginForm({ email, password }) {
  const errors = {
    email: validateEmail(email),
    password: password ? '' : AUTH_ERRORS.PASSWORD_REQUIRED,
  };
  return Object.fromEntries(Object.entries(errors).filter(([, message]) => message));
}

export function validateContactName(value) {
  const name = value.trim();
  if (!name) return CONTACT_ERRORS.NAME_REQUIRED;
  if (name.length < NAME_MIN_LENGTH) return CONTACT_ERRORS.NAME_LENGTH;
  return '';
}

export function validateSubject(value) {
  return value ? '' : CONTACT_ERRORS.SUBJECT_REQUIRED;
}

export function validateMessage(value) {
  const message = value.trim();
  if (!message) return CONTACT_ERRORS.MESSAGE_REQUIRED;
  if (message.length < MESSAGE_MIN_LENGTH) return CONTACT_ERRORS.MESSAGE_MIN_LENGTH;
  if (message.length > MESSAGE_MAX_LENGTH) return CONTACT_ERRORS.MESSAGE_MAX_LENGTH;
  return '';
}

export function validateContactForm({ name, email, subject, message }) {
  const errors = {
    name: validateContactName(name),
    email: validateEmail(email),
    subject: validateSubject(subject),
    message: validateMessage(message),
  };
  return Object.fromEntries(Object.entries(errors).filter(([, text]) => text));
}