import { ABOUT_TEAM, ABOUT_TEAM_SECTION } from '../../constants/about';
import styles from './AboutTeam.module.css';

function getInitials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .toUpperCase();
}

function AboutTeam() {
  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h2 className={styles.title}>{ABOUT_TEAM_SECTION.TITLE}</h2>
        <p className={styles.subtitle}>{ABOUT_TEAM_SECTION.SUBTITLE}</p>
      </div>

      <ul className={styles.list}>
        {ABOUT_TEAM.map((member) => (
          <li key={member.id} className={styles.member}>
            <span className={styles.avatar} aria-hidden="true">
              {getInitials(member.name)}
            </span>
            <h3 className={styles.name}>{member.name}</h3>
            <p className={styles.role}>{member.role}</p>
            <p className={styles.bio}>{member.bio}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default AboutTeam;