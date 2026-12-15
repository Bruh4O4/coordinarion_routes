import React from 'react';
import type { NotificationItem as NotificationType } from '../../types/INotificationItem';
import styles from './NotificationItem.module.css';
import cn from 'classnames';

const ICON_MAP: Record<NotificationType['status'], string> = {
  draft: '📝',
  submitted: '📨',
  in_approval: '⏳',
  approved: '✅',
  returned: '✏️',
  rejected: '❌',
};

export const NotificationItem: React.FC<{ item: NotificationType }> = ({ item }) => {
  return (
    <div
      className={cn(styles['notificationItem'], {
        [styles['isRead']]: item.isRead,
      })}
    >
      <span>{ICON_MAP[item.status]}</span>
      <div className={styles.conteiner}>
        <span className={styles.date}>{new Date(item.createdAt).toLocaleString('ru-RU')}</span>
        <p>{item.text}</p>
      </div>
    </div>
  );
};
