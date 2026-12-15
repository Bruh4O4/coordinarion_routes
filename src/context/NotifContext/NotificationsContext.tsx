import { useState, useEffect, useCallback, useMemo, type ReactNode } from 'react';
import type { NotificationItem } from '../../types/INotificationItem';
import {
  getMockNotifications,
  addMockNotification,
  markAllMockNotificationsRead,
} from '../../api/mockApi';
import { NotificationsContext } from './notificationsContextInstance';

export function NotificationsProvider({ children }: { children: ReactNode }) {
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const loadInitial = async () => {
      try {
        const data = await getMockNotifications();
        if (isMounted) {
          setNotifications(data);
          setError(null);
        }
      } catch (err) {
        if (isMounted) {
          setError('Не удалось загрузить уведомления');
          console.error(err);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    loadInitial();

    return () => {
      isMounted = false;
    };
  }, []);

  const refreshNotifications = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await getMockNotifications();
      setNotifications(data);
    } catch (err) {
      setError('Не удалось загрузить уведомления');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const addNotification = useCallback(
    async (status: NotificationItem['status'], text: string) => {
      try {
        await addMockNotification(status, text);
        const updated = await getMockNotifications();
        setNotifications(updated);
      } catch (err) {
        setError('Не удалось добавить уведомление');
        throw err;
      }
    },
    []
  );

  const markAllAsRead = useCallback(async () => {
    try {
      const updated = await markAllMockNotificationsRead();
      setNotifications(updated);
    } catch (err) {
      setError('Не удалось отметить уведомления прочитанными');
      throw err;
    }
  }, []);

  const unreadCount = useMemo(
    () => notifications.filter((item) => !item.isRead).length,
    [notifications]
  );

  return (
    <NotificationsContext.Provider
      value={{
        notifications,
        unreadCount,
        isLoading,
        error,
        addNotification,
        markAllAsRead,
        refreshNotifications,
      }}
    >
      {children}
    </NotificationsContext.Provider>
  );
}