import { ABOUT_HERO } from '../../constants/about';
import styles from './AboutHero.module.css';

function AboutHero() {
  return (
    <section className={styles.hero}>
      <p className={styles.eyebrow}>{ABOUT_HERO.EYEBROW}</p>
      <h1 className={styles.title}>
        {ABOUT_HERO.TITLE} <span>{ABOUT_HERO.TITLE_ACCENT}</span>
      </h1>
      <p className={styles.description}>{ABOUT_HERO.DESCRIPTION}</p>
    </section>
  );
}

export default AboutHero;