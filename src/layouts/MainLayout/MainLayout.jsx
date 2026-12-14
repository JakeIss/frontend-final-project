import { Outlet } from 'react-router';
import Header from '../../widgets/Header';
import Footer from '../../widgets/Footer';
import ScrollToTop from '../ScrollToTop';
import styles from './MainLayout.module.css';

function MainLayout() {
  return (
    <div className={styles.layout}>
      <ScrollToTop />
      <a className="savepoint-skip-link" href="#main-content" onClick={(event) => {
        event.preventDefault();
        document.getElementById('main-content')?.focus();
      }}>Skip to main content</a>
      <Header />
      <main className={styles.main} id="main-content" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default MainLayout;