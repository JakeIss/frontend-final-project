import { createContext, useContext } from 'react';
import { PRICE_OPTIONS, SORT_OPTIONS } from '../../../constants/catalog';
import styles from './CatalogFilters.module.css';

const FiltersContext = createContext(null);

function useCatalogFiltersContext() {
  const context = useContext(FiltersContext);
  if (!context) {
    throw new Error('CatalogFilters controls must be inside CatalogFilters');
  }
  return context;
}

function CatalogFilters({ filters, onChange, onReset, hasFilters, dealsOnly = false, children }) {
  return (
    <FiltersContext.Provider value={{ filters, onChange, onReset, hasFilters }}>
      <div className={`${styles.panel} ${dealsOnly ? styles.dealsPanel : ''}`} role="group" aria-label="Catalog filters">
        {children}
      </div>
    </FiltersContext.Provider>
  );
}

function SelectFilter({ label, name, options }) {
  const { filters, onChange } = useCatalogFiltersContext();

  return (
    <label className={styles.field}>
      <span>{label}</span>
      <select value={filters[name]} onChange={(event) => onChange(name, event.target.value)}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>
    </label>
  );
}

function GenreFilter({ genres }) {
  const options = [
    { value: '', label: 'All genres' },
    ...genres.map((genre) => ({ value: genre, label: genre })),
  ];
  return <SelectFilter label="Genre" name="genre" options={options} />;
}

function PriceFilter() {
  return <SelectFilter label="Price" name="price" options={PRICE_OPTIONS} />;
}

function SortFilter() {
  return <SelectFilter label="Sort by" name="sort" options={SORT_OPTIONS} />;
}

function SaleFilter() {
  const { filters, onChange } = useCatalogFiltersContext();
  return (
    <label className={styles.sale}>
      <input
        type="checkbox"
        checked={filters.sale}
        onChange={(event) => onChange('sale', event.target.checked ? '1' : '')}
      />
      On sale only
    </label>
  );
}

function ResetFilter() {
  const { hasFilters, onReset } = useCatalogFiltersContext();
  return (
    <button type="button" className={styles.reset} disabled={!hasFilters} onClick={onReset}>
      Reset all
    </button>
  );
}

CatalogFilters.Genre = GenreFilter;
CatalogFilters.Price = PriceFilter;
CatalogFilters.Sort = SortFilter;
CatalogFilters.Sale = SaleFilter;
CatalogFilters.Reset = ResetFilter;

export default CatalogFilters;
