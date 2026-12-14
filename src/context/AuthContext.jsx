import { validateNickname } from '../utils/validators';
import { createContext, useContext, useState } from 'react';
import { USERS_STORAGE_KEY, SESSION_STORAGE_KEY } from '../constants/auth';
import { AUTH_ERRORS } from '../constants/authMessages';

const AuthContext = createContext(null);

function readUsers() {
  try {
    const raw = localStorage.getItem(USERS_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeUsers(users) {
  try {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  } catch {
    // Storage unavailable: registration will not persist.
  }
}

function toPublicUser(user) {
  return { email: user.email, nickname: user.nickname };
}

function getInitialUser() {
  try {
    const sessionEmail = localStorage.getItem(SESSION_STORAGE_KEY);
    if (!sessionEmail) return null;
    const found = readUsers().find((item) => item.email === sessionEmail);
    return found ? toPublicUser(found) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getInitialUser);

  function register({ email, nickname, password }) {
    const normalizedEmail = email.trim().toLowerCase();
    const users = readUsers();

    if (users.some((item) => item.email === normalizedEmail)) {
      return { ok: false, errors: { email: AUTH_ERRORS.EMAIL_TAKEN } };
    }

    writeUsers([
      ...users,
      { email: normalizedEmail, nickname: nickname.trim(), password },
    ]);
    return { ok: true };
  }

  function login({ email, password }) {
    const normalizedEmail = email.trim().toLowerCase();
    const found = readUsers().find(
      (item) => item.email === normalizedEmail && item.password === password,
    );

    if (!found) {
      return { ok: false, errors: { form: AUTH_ERRORS.INVALID_CREDENTIALS } };
    }

    try {
      localStorage.setItem(SESSION_STORAGE_KEY, found.email);
    } catch {
      // The session works until the page is reloaded.
    }
    setUser(toPublicUser(found));
    return { ok: true };
  }

  function updateNickname(value) {
    if (!user) return { ok: false, error: 'Please log in again.' };
    const error = validateNickname(value);
    if (error) return { ok: false, error };
    const nickname = value.trim();
    try {
      const users = readUsers();
      const index = users.findIndex((item) => item.email === user.email);
      if (index === -1) return { ok: false, error: 'Account not found. Please log in again.' };
      const updated = { ...users[index], nickname };
      users[index] = updated;
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
      setUser(toPublicUser(updated));
      return { ok: true };
    } catch {
      return { ok: false, error: 'Unable to save profile. Please try again.' };
    }
  }

  function logout() {
    try {
      localStorage.removeItem(SESSION_STORAGE_KEY);
    } catch {
      // Nothing to clean up.
    }
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated: Boolean(user), register, login, logout, updateNickname }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}