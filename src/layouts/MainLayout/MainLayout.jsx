import { Outlet } from 'react-router';
import Header from '../../widgets/Header';
import Footer from '../../widgets/Footer';
import ScrollToTop from '../ScrollToTop';
import styles from './MainLayout.module.css';

function MainLayout() {
  return (
    <div className={styles.layout}>
      <ScrollToTop />
      <Header />
      <main className={styles.main}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default MainLayout;