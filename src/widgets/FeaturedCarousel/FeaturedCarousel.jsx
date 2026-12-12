import { useState } from 'react';
import { Link } from 'react-router';
import { ROUTES } from '../../constants/routes';
import { ArrowRightIcon, ChevronLeftIcon, ChevronRightIcon, GamepadIcon, StarIcon } from '../../shared/Icons';
import { games } from '../../data/games';
import styles from './FeaturedCarousel.module.css';

const featuredGames = games.filter((game) => game.isFeatured);

export default function FeaturedCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedCover, setFailedCover] = useState(null);
  const featured = featuredGames[activeIndex];
  const slideCount = featuredGames.length;

  function changeSlide(direction) {
    if (slideCount > 1) {
      setActiveIndex((index) => (index + direction + slideCount) % slideCount);
    }
  }

  if (!featured) return null;

  return (
    <section className={styles.carousel} aria-label="Featured games" aria-roledescription="carousel">
      <div className={styles.hero}>
        <div className={styles.heroContent} aria-live="polite">
          <span className={styles.eyebrow}><GamepadIcon size={18} /> Featured game</span>
          <h1 id="featured-title">{featured.title}</h1>
          <p className={styles.description}>{featured.description}</p>
          <div className={styles.meta}>
            <span>{featured.genres.join(' / ')}</span>
            <span><StarIcon size={16} /> {featured.rating.toFixed(1)}</span>
          </div>
          <div className={styles.actions}>
            <Link className={styles.primary} to={`/games/${featured.id}`}>
              Explore game <ArrowRightIcon size={18} />
            </Link>
            <Link className={styles.secondary} to={ROUTES.STORE}>Browse store</Link>
          </div>
        </div>
        <div className={styles.heroArtwork}>
          {featured.cover && failedCover !== featured.cover ? (
            <img key={featured.id} src={featured.cover} alt={featured.title}
              onError={() => setFailedCover(featured.cover)} />
          ) : (
            <GamepadIcon className={styles.artworkFallback} size={56} aria-hidden="true" />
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
              <ChevronLeftIcon size={22} aria-hidden="true" />
            </button>
            <button type="button" className={styles.carouselArrow}
              aria-label="Next featured game" onClick={() => changeSlide(1)}>
              <ChevronRightIcon size={22} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
