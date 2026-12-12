import { CONTACT_HERO } from '../../constants/contact';
import styles from './ContactHero.module.css';

function ContactHero() {
  return (
    <section className={styles.hero}>
      <p className={styles.eyebrow}>{CONTACT_HERO.EYEBROW}</p>
      <h1 className={styles.title}>
        {CONTACT_HERO.TITLE} <span>{CONTACT_HERO.TITLE_ACCENT}</span>
      </h1>
      <p className={styles.description}>{CONTACT_HERO.DESCRIPTION}</p>
    </section>
  );
}

export default ContactHero;