import { ROUTES } from '../../constants/routes';
import { ABOUT_CTA } from '../../constants/about';
import Button from '../../shared/Button';
import styles from './AboutCta.module.css';

function AboutCta() {
  return (
    <section className={styles.cta}>
      <h2 className={styles.title}>{ABOUT_CTA.TITLE}</h2>
      <p className={styles.text}>{ABOUT_CTA.TEXT}</p>
      <div className={styles.actions}>
        <Button to={ROUTES.STORE}>{ABOUT_CTA.PRIMARY_LABEL}</Button>
        <Button to={ROUTES.CONTACT} variant="secondary">
          {ABOUT_CTA.SECONDARY_LABEL}
        </Button>
      </div>
    </section>
  );
}

export default AboutCta;