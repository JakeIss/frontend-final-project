import { PASSWORD_REQUIREMENTS } from './authMessages';

export const REGISTER_FIELDS = [
  {
    name: 'email',
    label: 'Email',
    type: 'email',
    autoComplete: 'email',
    placeholder: 'you@example.com',
  },
  {
    name: 'nickname',
    label: 'Nickname',
    autoComplete: 'username',
    placeholder: 'Your nickname',
  },
  {
    name: 'password',
    label: 'Password',
    type: 'password',
    autoComplete: 'new-password',
    hintTitle: 'Password must contain:',
    hintList: PASSWORD_REQUIREMENTS,
  },
  {
    name: 'confirmPassword',
    label: 'Repeat password',
    type: 'password',
    autoComplete: 'new-password',
  },
];

export const LOGIN_FIELDS = [
  {
    name: 'email',
    label: 'Email',
    type: 'email',
    autoComplete: 'email',
    placeholder: 'you@example.com',
  },
  {
    name: 'password',
    label: 'Password',
    type: 'password',
    autoComplete: 'current-password',
  },
];