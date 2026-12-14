export const PRICE_OPTIONS = [
  { value: '', label: 'Any price' },
  { value: '10', label: 'Up to $10' },
  { value: '20', label: 'Up to $20' },
  { value: '40', label: 'Up to $40' },
  { value: '60', label: 'Up to $60' },
];

export const SORT_OPTIONS = [
  { value: '', label: 'Default' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'rating', label: 'Highest rated' },
  { value: 'newest', label: 'Newest releases' },
  { value: 'title', label: 'Name: A to Z' },
];

export const CATALOG_PARAMS = ['q', 'genre', 'price', 'sale', 'sort'];

export const SEARCH_DEBOUNCE_MS = 250;
