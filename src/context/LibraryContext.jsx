import { createContext, useContext, useState } from 'react';
import { LIBRARY_STORAGE_PREFIX } from '../constants/library';
import { useAuth } from './AuthContext';

const LibraryContext = createContext(null);

function readItems(email) {
  if (!email) return [];
  try {
    const raw = localStorage.getItem(LIBRARY_STORAGE_PREFIX + email);
    const parsed = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item) => item && typeof item.id === 'string' && typeof item.purchasedAt === 'number')
      .map((item) => ({
        ...item,
        playedSeconds: typeof item.playedSeconds === 'number' ? item.playedSeconds : 0,
      }));
  } catch {
    return [];
  }
}

function writeItems(email, items) {
  if (!email) return;
  try {
    localStorage.setItem(LIBRARY_STORAGE_PREFIX + email, JSON.stringify(items));
  } catch {
    // The library works until the page is reloaded.
  }
}

export function LibraryProvider({ children }) {
  const { user } = useAuth();
  const email = user?.email ?? null;

  const [state, setState] = useState(() => ({ email, items: readItems(email) }));

  // Другой пользователь (вход или выход): перечитываем его библиотеку
  if (state.email !== email) {
    setState({ email, items: readItems(email) });
  }

  const items = state.email === email ? state.items : [];

  function update(nextItems) {
    writeItems(email, nextItems);
    setState({ email, items: nextItems });
  }

  function isInLibrary(id) {
    return items.some((item) => item.id === id);
  }

  function addManyToLibrary(ids) {
    if (!email) return;
    const fresh = ids.filter((id) => !isInLibrary(id));
    if (fresh.length === 0) return;
    const now = Date.now();
    update([...items, ...fresh.map((id) => ({ id, purchasedAt: now, playedSeconds: 0 }))]);
  }

  // Добавляет к общему времени игры длительность закончившейся сессии
  function addPlaytime(id, seconds) {
    if (!email || seconds <= 0 || !isInLibrary(id)) return;
    update(items.map((item) => (
      item.id === id ? { ...item, playedSeconds: item.playedSeconds + seconds } : item
    )));
  }

  return (
    <LibraryContext.Provider
      value={{ items, count: items.length, isInLibrary, addManyToLibrary, addPlaytime }}
    >
      {children}
    </LibraryContext.Provider>
  );
}

export function useLibrary() {
  const context = useContext(LibraryContext);
  if (!context) throw new Error('useLibrary must be used inside LibraryProvider');
  return context;
}