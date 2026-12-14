import styles from './SystemRequirements.module.css';

const FIELDS = [
  { key: 'os', label: 'OS' },
  { key: 'processor', label: 'Processor' },
  { key: 'memory', label: 'Memory' },
  { key: 'graphics', label: 'Graphics' },
  { key: 'storage', label: 'Storage' },
];

const LEVELS = [
  { key: 'minimum', title: 'Minimum' },
  { key: 'recommended', title: 'Recommended' },
];

export default function SystemRequirements({ requirements }) {
  if (!requirements) return null;

  const levels = LEVELS.filter(({ key }) => requirements[key]);
  if (levels.length === 0) return null;

  return (
    <section className={styles.section}>
      <h2 className={styles.heading}>System requirements</h2>
      <div className={styles.grid}>
        {levels.map(({ key, title }) => {
          const rows = FIELDS.filter(({ key: field }) => requirements[key][field]);
          return (
            <div key={key} className={styles.card}>
              <h3 className={styles.title}>{title}</h3>
              <dl className={styles.list}>
                {rows.map(({ key: field, label }) => (
                  <div key={field} className={styles.row}>
                    <dt>{label}</dt>
                    <dd>{requirements[key][field]}</dd>
                  </div>
                ))}
              </dl>
            </div>
          );
        })}
      </div>
    </section>
  );
}