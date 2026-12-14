import { useEffect, useState } from 'react';

// Секунды, прошедшие с момента startedAt, обновляются раз в секунду
export default function useElapsedSeconds(startedAt) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  return Math.max(0, Math.floor((now - startedAt) / 1000));
}