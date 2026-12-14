import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { afterEach, beforeEach, expect, test } from 'vitest';
import { AuthProvider, useAuth } from '../src/context/AuthContext';
import { SESSION_STORAGE_KEY, USERS_STORAGE_KEY } from '../src/constants/auth';
import ProfilePage from '../src/pages/ProfilePage';

const email = 'player@example.test';
const account = { email, nickname: 'PlayerOne', password: 'test-only' };

beforeEach(() => {
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify([account]));
  localStorage.setItem(SESSION_STORAGE_KEY, email);
});
afterEach(() => {
  localStorage.removeItem(USERS_STORAGE_KEY);
  localStorage.removeItem(SESSION_STORAGE_KEY);
});

function SessionNickname() {
  const { user } = useAuth();
  return <output aria-label="Current nickname">{user?.nickname}</output>;
}
function renderProfile() {
  return render(<MemoryRouter><AuthProvider><SessionNickname /><ProfilePage /></AuthProvider></MemoryRouter>);
}

test('profile displays account information and disables saving unchanged or invalid values', async () => {
  const user = userEvent.setup();
  renderProfile();
  expect(screen.getByLabelText('Email address')).toHaveValue(email);
  const nickname = screen.getByLabelText('Nickname');
  const save = screen.getByRole('button', { name: 'Save changes' });
  expect(save).toBeDisabled();
  await user.clear(nickname);
  await user.type(nickname, 'a');
  expect(nickname).toHaveAttribute('aria-invalid', 'true');
  expect(save).toBeDisabled();
});

test('saving a nickname updates context and persists across a remount', async () => {
  const user = userEvent.setup();
  const view = renderProfile();
  const nickname = screen.getByLabelText('Nickname');
  await user.clear(nickname);
  await user.type(nickname, 'PlayerTwo');
  await user.click(screen.getByRole('button', { name: 'Save changes' }));
  expect(screen.getByText('Profile updated.')).toBeVisible();
  expect(screen.getByLabelText('Current nickname')).toHaveTextContent('PlayerTwo');
  expect(JSON.parse(localStorage.getItem(USERS_STORAGE_KEY))).toEqual([{ ...account, nickname: 'PlayerTwo' }]);
  view.unmount();
  renderProfile();
  expect(screen.getByLabelText('Nickname')).toHaveValue('PlayerTwo');
});
