import AboutHero from '../../widgets/AboutHero';
import AboutStats from '../../widgets/AboutStats';
import AboutPurpose from '../../widgets/AboutPurpose';
import AboutTeam from '../../widgets/AboutTeam';
import AboutCta from '../../widgets/AboutCta';
import styles from './AboutPage.module.css';

function AboutPage() {
  return (
    <div className={styles.page}>
      <AboutHero />
      <AboutStats />
      <AboutPurpose />
      <AboutTeam />
      <AboutCta />
    </div>
  );
}

export default AboutPage;