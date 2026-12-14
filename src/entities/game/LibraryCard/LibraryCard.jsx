import { useState } from 'react';
import { Link } from 'react-router';
import { getGamePath } from '../../../constants/routes';
import useElapsedSeconds from '../../../hooks/useElapsedSeconds';
import { CloseIcon, GamepadIcon, PlayIcon, StarIcon } from '../../../shared/Icons';
import { formatClock, formatPlaytime } from '../../../utils/playtime';
import styles from './LibraryCard.module.css';

function SessionTimer({ startedAt }) {
  const seconds = useElapsedSeconds(startedAt);
  return <span className={styles.session} role="timer">{formatClock(seconds)}</span>;
}

export default function LibraryCard({
  game,
  playedSeconds = 0,
  startedAt = null,
  isPlaying,
  isBlocked = false,
  onPlay,
  onStop,
}) {
  const [failedCover, setFailedCover] = useState(null);
  const path = getGamePath(game.id);

  return (
    <article className={`${styles.card} ${isPlaying ? styles.playing : ''}`}>
      <div className={styles.artwork}>
        <Link to={path} className={styles.coverLink} aria-label={`View ${game.title}`}>
          {game.cover && failedCover !== game.cover ? (
            <img
              className={styles.cover}
              src={game.cover}
              alt={game.title}
              loading="lazy"
              onError={() => setFailedCover(game.cover)}
            />
          ) : (
            <div className={styles.placeholder} aria-hidden="true">
              <GamepadIcon size={40} />
              <span>{game.title}</span>
            </div>
          )}
        </Link>
        {isPlaying && (
          <span className={styles.status} role="status">
            <span className={styles.dot} aria-hidden="true" /> Now playing
          </span>
        )}
      </div>

      <div className={styles.content}>
        <div className={styles.meta}>
          <span className={styles.genre}>{game.genres.join(' / ')}</span>
          <span className={styles.rating}><StarIcon size={14} /> {game.rating.toFixed(1)}</span>
        </div>
        <h3 className={styles.title}><Link to={path}>{game.title}</Link></h3>

        <dl className={styles.stats}>
          <div>
            <dt>Total played</dt>
            <dd>{formatPlaytime(playedSeconds)}</dd>
          </div>
          <div>
            <dt>This session</dt>
            <dd>{isPlaying && startedAt !== null ? <SessionTimer startedAt={startedAt} /> : '—'}</dd>
          </div>
        </dl>

        {isPlaying ? (
          <button
            type="button"
            className={`${styles.button} ${styles.stop}`}
            onClick={() => onStop(game.id)}
          >
            <CloseIcon /> Stop
          </button>
        ) : (
          <button
            type="button"
            className={`${styles.button} ${styles.play}`}
            onClick={() => onPlay(game.id)}
            disabled={isBlocked}
            title={isBlocked ? 'Stop the running game first' : undefined}
          >
            <PlayIcon size={18} /> Play
          </button>
        )}
      </div>
    </article>
  );
}