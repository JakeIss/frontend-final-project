import { ArrowRight, Gamepad2, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import ThemeSwitcher from '../../shared/ThemeSwitcher/ThemeSwitcher';
import { games } from '../../data/games';
import GameCard from '../../entities/game/GameCard/GameCard.jsx';
import styles from './HomePage.module.css';

const featured = games.find((game) => game.isFeatured);
const topRated = [...games].sort((a, b) => b.rating - a.rating).slice(0, 4);
const deals = games.filter((game) => game.discount > 0)
  .sort((a, b) => b.discount - a.discount).slice(0, 4);
const detailsPath = (id) => `/games/${id}`;

export default function HomePage() {
  return (
    <div className={styles.page}>
      <div className={styles.themeControls}>
        <ThemeSwitcher />
      </div>
      {featured && (
        <section className={styles.hero} aria-labelledby="featured-title">
          <div className={styles.heroContent}>
            <span className={styles.eyebrow}><Gamepad2 size={18} /> Featured game</span>
            <h1 id="featured-title">{featured.title}</h1>
            <p className={styles.description}>{featured.description}</p>
            <div className={styles.meta}>
              <span>{featured.genres.join(' / ')}</span>
              <span><Star size={16} /> {featured.rating.toFixed(1)}</span>
            </div>
            <div className={styles.actions}>
              <Link className={styles.primary} to={detailsPath(featured.id)}>
                Explore game <ArrowRight size={18} />
              </Link>
              <Link className={styles.secondary} to="/store">Browse store</Link>
            </div>
          </div>
          <div className={styles.heroArtwork}>
            {featured.cover && (
              <img src={featured.cover} alt={featured.title}
                onError={(event) => { event.currentTarget.hidden = true; }} />
            )}
          </div>
        </section>
      )}
      <section className={styles.section} aria-labelledby="top-rated-title">
        <div className={styles.sectionHeader}>
          <h2 id="top-rated-title">Top rated</h2>
          <Link to="/store">Browse all <ArrowRight size={16} /></Link>
        </div>
        <div className={styles.grid}>
          {topRated.map((game) => <GameCard key={game.id} game={game} detailsPath={detailsPath(game.id)} />)}
        </div>
      </section>
      <section className={styles.section} aria-labelledby="deals-title">
        <div className={styles.sectionHeader}>
          <h2 id="deals-title">Special offers</h2>
          <Link to="/store">Browse all <ArrowRight size={16} /></Link>
        </div>
        <div className={styles.grid}>
          {deals.map((game) => <GameCard key={game.id} game={game} detailsPath={detailsPath(game.id)} />)}
        </div>
      </section>
    </div>
  );
}
