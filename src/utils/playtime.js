const pad = (value) => String(value).padStart(2, '0');

// Таймер сессии: 00:12:45
export function formatClock(totalSeconds) {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}

// Общее время: 2 h 15 min
export function formatPlaytime(totalSeconds) {
  if (totalSeconds <= 0) return 'Not played yet';
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  if (hours === 0 && minutes === 0) return '< 1 min';
  if (hours === 0) return `${minutes} min`;
  return `${hours} h ${minutes} min`;
}