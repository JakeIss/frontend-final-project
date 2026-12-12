import { ABOUT_STATS } from '../../constants/about';
import useCountUp from '../../hooks/useCountUp';
import styles from './AboutStats.module.css';

function StatItem({ value, suffix, label }) {
  const { ref, value: current } = useCountUp(value);

  return (
    <li ref={ref} className={styles.item}>
      <span className={styles.value}>
        {current.toLocaleString('en-US')}
        {suffix}
      </span>
      <span className={styles.label}>{label}</span>
    </li>
  );
}

function AboutStats() {
  return (
    <section aria-label="SavePoint in numbers">
      <ul className={styles.grid}>
        {ABOUT_STATS.map((stat) => (
          <StatItem
            key={stat.id}
            value={stat.value}
            suffix={stat.suffix}
            label={stat.label}
          />
        ))}
      </ul>
    </section>
  );
}

export default AboutStats;