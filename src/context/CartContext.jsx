import { createContext, useContext, useState } from 'react';
import { CART_STORAGE_PREFIX } from '../constants/cart';
import { useAuth } from './AuthContext';
import { useLibrary } from './LibraryContext';

const CartContext = createContext(null);

function readItems(email) {
  if (!email) return [];
  try {
    const raw = localStorage.getItem(CART_STORAGE_PREFIX + email);
    const parsed = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item) => item
        && typeof item.id === 'string'
        && typeof item.addedAt === 'number'
        && typeof item.selected === 'boolean',
    );
  } catch {
    return [];
  }
}

function writeItems(email, items) {
  if (!email) return;
  try {
    localStorage.setItem(CART_STORAGE_PREFIX + email, JSON.stringify(items));
  } catch {
    // The cart works until the page is reloaded.
  }
}

export function CartProvider({ children }) {
  const { user } = useAuth();
  const { isInLibrary } = useLibrary();
  const email = user?.email ?? null;

  const [state, setState] = useState(() => ({ email, items: readItems(email) }));

  // Другой пользователь (вход или выход): перечитываем его корзину
  if (state.email !== email) {
    setState({ email, items: readItems(email) });
  }

  const items = state.email === email ? state.items : [];

  function update(updater) {
    const nextItems = updater(items);
    writeItems(email, nextItems);
    setState({ email, items: nextItems });
  }

  function isInCart(id) {
    return items.some((item) => item.id === id);
  }

  function addToCart(id) {
    if (!email || isInLibrary(id)) return false;
    if (!isInCart(id)) {
      update((current) => [...current, { id, addedAt: Date.now(), selected: true }]);
    }
    return true;
  }

  function addManyToCart(ids) {
    if (!email) return [];
    const available = ids.filter((id) => !isInLibrary(id));
    const fresh = available.filter((id) => !isInCart(id));
    if (fresh.length > 0) {
      const now = Date.now();
      update((current) => [
        ...current,
        ...fresh.map((id) => ({ id, addedAt: now, selected: true })),
      ]);
    }
    return available;
  }

  function removeFromCart(id) {
    update((current) => current.filter((item) => item.id !== id));
  }

  function removeManyFromCart(ids) {
    update((current) => current.filter((item) => !ids.includes(item.id)));
  }

  function toggleSelected(id) {
    update((current) => current.map(
      (item) => (item.id === id ? { ...item, selected: !item.selected } : item),
    ));
  }

  function setAllSelected(selected) {
    update((current) => current.map((item) => ({ ...item, selected })));
  }

  return (
    <CartContext.Provider
      value={{
        items,
        count: items.length,
        selectedCount: items.filter((item) => item.selected).length,
        isInCart,
        addToCart,
        addManyToCart,
        removeFromCart,
        removeManyFromCart,
        toggleSelected,
        setAllSelected,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used inside CartProvider');
  return context;
}