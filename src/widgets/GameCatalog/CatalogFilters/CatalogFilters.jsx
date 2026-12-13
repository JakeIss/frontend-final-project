import { PRICE_OPTIONS, SORT_OPTIONS } from '../../../constants/catalog';
import styles from './CatalogFilters.module.css';

export default function CatalogFilters({ genres, filters, onChange, onReset, hasFilters, dealsOnly = false }) {
  return (
    <div className={`${styles.panel} ${dealsOnly ? styles.dealsPanel : ''}`} role="group" aria-label="Catalog filters">
      <label className={styles.field}>
        <span>Genre</span>
        <select value={filters.genre} onChange={(event) => onChange('genre', event.target.value)}>
          <option value="">All genres</option>
          {genres.map((genre) => <option key={genre} value={genre}>{genre}</option>)}
        </select>
      </label>

      <label className={styles.field}>
        <span>Price</span>
        <select value={filters.price} onChange={(event) => onChange('price', event.target.value)}>
          {PRICE_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
      </label>

      <label className={styles.field}>
        <span>Sort by</span>
        <select value={filters.sort} onChange={(event) => onChange('sort', event.target.value)}>
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
      </label>

      {!dealsOnly && <label className={styles.sale}>
        <input
          type="checkbox"
          checked={filters.sale}
          onChange={(event) => onChange('sale', event.target.checked ? '1' : '')}
        />
        On sale only
      </label>}

      <button type="button" className={styles.reset} disabled={!hasFilters} onClick={onReset}>
        Reset all
      </button>
    </div>
  );
}
