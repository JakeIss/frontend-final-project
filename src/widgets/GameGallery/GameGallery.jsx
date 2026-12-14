import { useState } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '../../shared/Icons';
import styles from './GameGallery.module.css';

export default function GameGallery({ title, screenshots }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [failed, setFailed] = useState([]);

  const images = screenshots.filter((src) => !failed.includes(src));
  if (images.length === 0) return null;

  const count = images.length;
  const index = Math.min(activeIndex, count - 1);

  function change(direction) {
    if (count > 1) setActiveIndex((index + direction + count) % count);
  }

  function handleKeyDown(event) {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      change(-1);
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      change(1);
    }
  }

  function markFailed(src) {
    setFailed((prev) => [...prev, src]);
  }

  return (
    <section
      className={styles.gallery}
      aria-label={`${title} screenshots`}
      aria-roledescription="carousel"
      onKeyDown={handleKeyDown}
    >
      <div className={styles.stage}>
        <img
          key={images[index]}
          className={styles.main}
          src={images[index]}
          alt={`${title} screenshot ${index + 1} of ${count}`}
          onError={() => markFailed(images[index])}
        />
        {count > 1 && (
          <>
            <button
              type="button"
              className={`${styles.arrow} ${styles.prev}`}
              aria-label="Previous screenshot"
              onClick={() => change(-1)}
            >
              <ChevronLeftIcon size={22} />
            </button>
            <button
              type="button"
              className={`${styles.arrow} ${styles.next}`}
              aria-label="Next screenshot"
              onClick={() => change(1)}
            >
              <ChevronRightIcon size={22} />
            </button>
            <span className={styles.counter} aria-live="polite">
              {index + 1} / {count}
            </span>
          </>
        )}
      </div>

      {count > 1 && (
        <ul className={styles.thumbs}>
          {images.map((src, i) => (
            <li key={src}>
              <button
                type="button"
                className={styles.thumb}
                aria-label={`Show screenshot ${i + 1}`}
                aria-pressed={i === index}
                onClick={() => setActiveIndex(i)}
              >
                <img src={src} alt="" loading="lazy" onError={() => markFailed(src)} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}