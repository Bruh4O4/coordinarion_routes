import { useContext } from 'react';
import {
  NotificationsContext,
  type NotificationsContextType,
} from './notificationsContextInstance';

export function useNotifications(): NotificationsContextType {
  const context = useContext(NotificationsContext);
  if (!context) {
    throw new Error('useNotifications должен использоваться внутри NotificationsProvider');
  }
  return context;
}