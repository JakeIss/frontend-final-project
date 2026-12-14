import { createContext, useContext, useState } from 'react';
import { WISHLIST_STORAGE_PREFIX } from '../constants/wishlist';
import { useAuth } from './AuthContext';
import { useLibrary } from './LibraryContext';

const WishlistContext = createContext(null);

function readItems(email) {
  if (!email) return [];
  try {
    const raw = localStorage.getItem(WISHLIST_STORAGE_PREFIX + email);
    const parsed = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item) => item && typeof item.id === 'string' && typeof item.addedAt === 'number',
    );
  } catch {
    return [];
  }
}

function writeItems(email, items) {
  if (!email) return;
  try {
    localStorage.setItem(WISHLIST_STORAGE_PREFIX + email, JSON.stringify(items));
  } catch {
    // The wishlist works until the page is reloaded.
  }
}

export function WishlistProvider({ children }) {
  const { user } = useAuth();
  const { isInLibrary } = useLibrary();
  const email = user?.email ?? null;

  const [state, setState] = useState(() => ({ email, items: readItems(email) }));

  // Другой пользователь (вход или выход): перечитываем его список
  if (state.email !== email) {
    setState({ email, items: readItems(email) });
  }

  const items = state.email === email ? state.items : [];

  function update(updater) {
    const nextItems = updater(items);
    writeItems(email, nextItems);
    setState({ email, items: nextItems });
  }

  function isWishlisted(id) {
    return items.some((item) => item.id === id);
  }

  // Купленную игру в виш-лист добавить нельзя
  function addToWishlist(id) {
    if (!email || isInLibrary(id)) return false;
    if (!isWishlisted(id)) {
      update((current) => [...current, { id, addedAt: Date.now() }]);
    }
    return true;
  }

  function removeFromWishlist(id) {
    update((current) => current.filter((item) => item.id !== id));
  }

  function removeManyFromWishlist(ids) {
    update((current) => current.filter((item) => !ids.includes(item.id)));
  }

  function toggleWishlist(id) {
    if (isWishlisted(id)) removeFromWishlist(id);
    else addToWishlist(id);
  }

  return (
    <WishlistContext.Provider
      value={{
        items,
        count: items.length,
        isWishlisted,
        addToWishlist,
        removeFromWishlist,
        removeManyFromWishlist,
        toggleWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) throw new Error('useWishlist must be used inside WishlistProvider');
  return context;
}