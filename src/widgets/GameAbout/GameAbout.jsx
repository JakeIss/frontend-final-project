import styles from './GameAbout.module.css';

function formatDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export default function GameAbout({ game }) {
  const details = [
    { label: 'Genres', value: game.genres.join(', ') },
    { label: 'Developer', value: game.developer },
    { label: 'Release date', value: formatDate(game.releaseDate) },
    { label: 'Rating', value: `${game.rating.toFixed(1)} / 5` },
  ].filter((item) => item.value);

  return (
    <section className={styles.section}>
      <h2 className={styles.heading}>Details</h2>
      <dl className={styles.list}>
        {details.map((item) => (
          <div key={item.label} className={styles.row}>
            <dt>{item.label}</dt>
            <dd>{item.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}