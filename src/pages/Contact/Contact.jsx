import ContactHero from '../../widgets/ContactHero';
import ContactForm from '../../widgets/ContactForm';
import ContactSocials from '../../widgets/ContactSocials';
import styles from './Contact.module.css';

function Contact() {
  return (
    <div className={styles.page}>
      <ContactHero />
      <ContactForm />
      <ContactSocials />
    </div>
  );
}

export default Contact;