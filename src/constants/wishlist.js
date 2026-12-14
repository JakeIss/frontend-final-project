import { SORT_OPTIONS } from './catalog';

// Полный ключ: префикс + email пользователя
export const WISHLIST_STORAGE_PREFIX = 'game-store-wishlist:';

export const WISHLIST_DEFAULT_SORT = 'added';

export const WISHLIST_SORT_OPTIONS = [
  { value: WISHLIST_DEFAULT_SORT, label: 'Recently added' },
  ...SORT_OPTIONS.filter((option) => option.value),
];