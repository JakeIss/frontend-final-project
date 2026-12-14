import ContactHero from '../../widgets/ContactHero';
import ContactForm from '../../widgets/ContactForm';
import ContactSocials from '../../widgets/ContactSocials';
import styles from './ContactPage.module.css';

function ContactPage() {
  return (
    <div className={styles.page}>
      <ContactHero />
      <ContactForm />
      <ContactSocials />
    </div>
  );
}

export default ContactPage;