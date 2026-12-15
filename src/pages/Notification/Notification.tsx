import styles from './Notification.module.css';
import { PageHeader } from '../../layout/PageHeader/PageHeader';
import { useNotifications } from '../../context/NotifContext/useNotifications';
import { Button } from '../../components/Button/Button';
import { NotificationItem } from '../../components/NotificationItem/NotificationItem';
import { List } from '../../components/List/List';

export function Notification() {
    const { notifications, unreadCount, isLoading, error, markAllAsRead } = useNotifications();

    return (
    <>
        <PageHeader
            title="Уведомления"
            rightSlot={
                unreadCount > 0 ? (
                    <Button variant="withBorder" type="button" onClick={markAllAsRead}>
                        Прочитать все ({unreadCount})
                    </Button>
                ) : undefined
            }
        />
        <div className={styles.conteiner}>
            {isLoading ? (
                <p>Загрузка...</p>
            ) : error ? (
                <p>{error}</p>
            ) : notifications.length === 0 ? (
                <h2>Уведомлений пока нет</h2>
            ) : (
                <List>
                    {notifications.map((item) => 
                        <NotificationItem key={item.id} item={item} />
                    )}
                </List>
            )}
        </div>
    </>
  );

}