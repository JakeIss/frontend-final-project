import { createContext, useContext, useState } from 'react';
import { useAuth } from './AuthContext';

const PlayingContext = createContext(null);

export function PlayingProvider({ children }) {
  const { user } = useAuth();
  const email = user?.email ?? null;

  const [state, setState] = useState({ email, playingId: null, startedAt: null });

  // Другой пользователь (вход или выход): запущенных игр нет
  if (state.email !== email) {
    setState({ email, playingId: null, startedAt: null });
  }

  const isCurrent = state.email === email;
  const playingId = isCurrent ? state.playingId : null;
  const startedAt = isCurrent ? state.startedAt : null;

  // Новую игру можно запустить, только когда никакая другая не запущена
  function play(id) {
    if (playingId !== null) return;
    setState({ email, playingId: id, startedAt: Date.now() });
  }

  // Возвращает длительность сессии в секундах
  function stop(id) {
    if (playingId !== id) return 0;
    const seconds = Math.floor((Date.now() - startedAt) / 1000);
    setState({ email, playingId: null, startedAt: null });
    return seconds;
  }

  return (
    <PlayingContext.Provider value={{ playingId, startedAt, play, stop }}>
      {children}
    </PlayingContext.Provider>
  );
}

export function usePlaying() {
  const context = useContext(PlayingContext);
  if (!context) throw new Error('usePlaying must be used inside PlayingProvider');
  return context;
}