import DealsSummary from '../../widgets/DealsSummary';
import GameCatalog from '../../widgets/GameCatalog';
import styles from './DealsPage.module.css';

export default function DealsPage() {
  return (
    <div className={styles.page}>
      <DealsSummary />
      <GameCatalog dealsOnly />
    </div>
  );
}
