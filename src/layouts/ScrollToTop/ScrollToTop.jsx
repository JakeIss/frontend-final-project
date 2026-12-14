import { useEffect } from 'react';
import { useLocation } from 'react-router';

// Прокручивает страницу вверх при переходе на другой адрес
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default ScrollToTop;