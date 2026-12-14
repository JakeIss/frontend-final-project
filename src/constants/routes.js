export const ROUTES = {
  HOME: '/',
  STORE: '/store',
  DEALS: '/deals',
  LIBRARY: '/library',
  WISHLIST: '/wishlist',
  CART: '/cart',
  PROFILE: '/profile',
  ABOUT: '/about',
  CONTACT: '/contact',
  LOGIN: '/login',
  REGISTER: '/register',
  GAME: '/games/:id',
};

export function getGamePath(id) {
  return `/games/${id}`;
}