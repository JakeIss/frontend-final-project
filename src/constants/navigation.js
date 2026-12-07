import { ROUTES } from './routes';

// requiresAuth: для гостей ссылка ведёт на страницу входа
export const NAV_LINKS = [
  { label: 'Home', to: ROUTES.HOME },
  { label: 'Store', to: ROUTES.STORE },
  { label: 'Deals', to: ROUTES.DEALS },
  { label: 'Library', to: ROUTES.LIBRARY, requiresAuth: true },
];

// Если у пункта есть href, это внешняя ссылка, иначе внутренняя (to)
export const FOOTER_COLUMNS = [
  {
    title: 'Explore',
    links: [
      { label: 'Home', to: ROUTES.HOME },
      { label: 'Store', to: ROUTES.STORE },
      { label: 'Deals', to: ROUTES.DEALS },
    ],
  },
  {
    title: 'My Account',
    links: [
      { label: 'Profile', to: ROUTES.PROFILE, requiresAuth: true },
      { label: 'Library', to: ROUTES.LIBRARY, requiresAuth: true },
      { label: 'Wishlist', to: ROUTES.WISHLIST, requiresAuth: true },
      { label: 'Cart', to: ROUTES.CART, requiresAuth: true },
    ],
  },
  {
    title: 'Information',
    links: [
      { label: 'About Us', to: ROUTES.ABOUT },
      { label: 'Contact Us', to: ROUTES.CONTACT },
    ],
  },
  {
    title: 'Social',
    links: [
      { label: 'Instagram', href: '#' },
      { label: 'Discord', href: '#' },
      { label: 'GitHub', href: '#' },
    ],
  },
];