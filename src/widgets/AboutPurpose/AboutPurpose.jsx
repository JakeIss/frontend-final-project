import { ABOUT_MISSION, ABOUT_VALUES } from '../../constants/about';
import { TagIcon, ShieldIcon, ZapIcon, UsersIcon } from '../../shared/Icons';
import styles from './AboutPurpose.module.css';

const VALUE_ICONS = {
  tag: TagIcon,
  shield: ShieldIcon,
  zap: ZapIcon,
  users: UsersIcon,
};

function AboutPurpose() {
  return (
    <section className={styles.section}>
      <div className={styles.mission}>
        <div className={styles.intro}>
          <h2 className={styles.title}>{ABOUT_MISSION.TITLE}</h2>
          <p className={styles.text}>{ABOUT_MISSION.TEXT}</p>
        </div>

        <ul className={styles.goals}>
          {ABOUT_MISSION.GOALS.map((goal) => (
            <li key={goal} className={styles.goal}>
              {goal}
            </li>
          ))}
        </ul>
      </div>

      <ul className={styles.values}>
        {ABOUT_VALUES.map((value) => {
          const Icon = VALUE_ICONS[value.icon];
          return (
            <li key={value.id} className={styles.card}>
              <span className={styles.icon}>
                <Icon />
              </span>
              <h3 className={styles.cardTitle}>{value.title}</h3>
              <p className={styles.cardText}>{value.text}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default AboutPurpose;