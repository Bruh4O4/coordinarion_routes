import { Outlet } from 'react-router-dom';
import { SideBar } from '../SideBar/SideBar';
import styles from './MainLayout.module.css';
import { useNotifications } from '../../context/NotifContext/useNotifications';

export const MainLayout = () => {
  const { unreadCount } = useNotifications();

  return (
    <div className={styles.layout}>
      <SideBar unreadCount={unreadCount} />
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  );
};