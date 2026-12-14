import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import './theme.css';
import './index.css';
import App from './App.jsx';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { WishlistProvider } from './context/WishlistContext';
import { LibraryProvider } from './context/LibraryContext';
import { CartProvider } from './context/CartContext';
import { PlayingProvider } from './context/PlayingContext';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <AuthProvider>
        <LibraryProvider>
          <WishlistProvider>
            <CartProvider>
              <PlayingProvider>
                <App />
              </PlayingProvider>
            </CartProvider>
          </WishlistProvider>
        </LibraryProvider>
      </AuthProvider>
    </ThemeProvider>
  </StrictMode>,
);