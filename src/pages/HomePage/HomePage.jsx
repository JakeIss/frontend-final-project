import { useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Gamepad2, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import ThemeSwitcher from '../../shared/ThemeSwitcher/ThemeSwitcher';
import { games } from '../../data/games';
import GameCard from '../../entities/game/GameCard/GameCard.jsx';
import styles from './HomePage.module.css';

const featuredGames = games.filter((game) => game.isFeatured);
const topRated = [...games].sort((a, b) => b.rating - a.rating).slice(0, 4);
const deals = games.filter((game) => game.discount > 0)
  .sort((a, b) => b.discount - a.discount).slice(0, 4);
const detailsPath = (id) => `/games/${id}`;

export default function HomePage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedCover, setFailedCover] = useState(null);
  const featured = featuredGames[activeIndex];
  const slideCount = featuredGames.length;

  function changeSlide(direction) {
    if (slideCount > 1) {
      setActiveIndex((index) => (index + direction + slideCount) % slideCount);
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.themeControls}>
        <ThemeSwitcher />
      </div>
      {featured && (
        <section className={styles.carousel} aria-label="Featured games" aria-roledescription="carousel">
          <div className={styles.hero}>
            <div className={styles.heroContent} aria-live="polite">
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
              {featured.cover && failedCover !== featured.cover ? (
                <img key={featured.id} src={featured.cover} alt={featured.title}
                  onError={() => setFailedCover(featured.cover)} />
              ) : (
                <Gamepad2 className={styles.artworkFallback} size={56} aria-hidden="true" />
              )}
            </div>
          </div>
          {slideCount > 1 && (
            <div className={styles.carouselControls}>
              <div className={styles.slideCount} aria-live="polite">
                {String(activeIndex + 1).padStart(2, '0')} / {String(slideCount).padStart(2, '0')}
              </div>
              <div className={styles.slideIndicators} role="group" aria-label="Choose featured game">
                {featuredGames.map((game, index) => (
                  <button
                    key={game.id}
                    type="button"
                    className={styles.slideIndicator}
                    aria-label={`Show ${game.title}`}
                    aria-pressed={activeIndex === index}
                    onClick={() => setActiveIndex(index)}
                  />
                ))}
              </div>
              <div className={styles.carouselArrows}>
                <button type="button" className={styles.carouselArrow}
                  aria-label="Previous featured game" onClick={() => changeSlide(-1)}>
                  <ChevronLeft size={22} aria-hidden="true" />
                </button>
                <button type="button" className={styles.carouselArrow}
                  aria-label="Next featured game" onClick={() => changeSlide(1)}>
                  <ChevronRight size={22} aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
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
