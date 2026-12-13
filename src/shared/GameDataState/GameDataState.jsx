import styles from './GameDataState.module.css';

export default function GameDataState({ request, children }) {
  const { status, data, retry } = request;

  if (status === 'loading') {
    return <div className={styles.state} role="status">Loading games...</div>;
  }

  if (status === 'error' || !Array.isArray(data)) {
    return (
      <section className={styles.state} aria-labelledby="games-error-title">
        <h2 id="games-error-title" role="alert">Unable to load games</h2>
        <p>Check your connection and try again.</p>
        <button type="button" onClick={retry}>Try again</button>
      </section>
    );
  }

  if (!data.length) {
    return (
      <section className={styles.state} role="status">
        <h2>No games available</h2>
        <p>The catalog is currently empty.</p>
        <button type="button" onClick={retry}>Refresh</button>
      </section>
    );
  }

  return children(data);
}
