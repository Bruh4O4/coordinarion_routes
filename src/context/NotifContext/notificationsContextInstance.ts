import { createContext } from 'react';
import type { NotificationItem } from '../../types/INotificationItem';

export interface NotificationsContextType {
  notifications: NotificationItem[];
  unreadCount: number;
  isLoading: boolean;
  error: string | null;
  addNotification: (status: NotificationItem['status'], text: string) => Promise<void>;
  markAllAsRead: () => Promise<void>;
  refreshNotifications: () => Promise<void>;
}

export const NotificationsContext = createContext<NotificationsContextType | null>(null);