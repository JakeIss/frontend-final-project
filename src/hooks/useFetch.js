import { useEffect, useState } from 'react';

export default function useFetch(url) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    async function load() {
      try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) throw new Error(`Request failed (${response.status})`);
        const data = await response.json();
        if (active) setResult({ url, attempt, status: 'success', data, error: null });
      } catch (error) {
        if (active) setResult({ url, attempt, status: 'error', data: null, error });
      }
    }

    load();
    return () => {
      active = false;
      controller.abort();
    };
  }, [url, attempt]);

  const current = result?.url === url && result.attempt === attempt ? result : null;
  return {
    status: current?.status ?? 'loading',
    data: current?.data ?? null,
    error: current?.error ?? null,
    retry: () => setAttempt((value) => value + 1),
  };
}
