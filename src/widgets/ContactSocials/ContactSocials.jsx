import {
  CONTACT_SOCIALS,
  CONTACT_SOCIALS_SECTION,
} from '../../constants/contact';
import {
  InstagramIcon,
  DiscordIcon,
  GithubIcon,
} from '../../shared/Icons';
import styles from './ContactSocials.module.css';

const SOCIAL_ICONS = {
  instagram: InstagramIcon,
  discord: DiscordIcon,
  github: GithubIcon,
};

function ContactSocials() {
  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h2 className={styles.title}>{CONTACT_SOCIALS_SECTION.TITLE}</h2>
        <p className={styles.subtitle}>{CONTACT_SOCIALS_SECTION.SUBTITLE}</p>
      </div>

      <ul className={styles.list}>
        {CONTACT_SOCIALS.map((social) => {
          const Icon = SOCIAL_ICONS[social.icon];
          const isExternal = social.href !== '#';
          return (
            <li key={social.id}>
              <a
                href={social.href}
                className={styles.card}
                {...(isExternal
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
              >
                <span className={styles.icon}>
                  <Icon />
                </span>
                <span className={styles.name}>{social.name}</span>
                <span className={styles.text}>{social.text}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default ContactSocials;