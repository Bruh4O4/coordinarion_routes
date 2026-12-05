import cn from 'classnames';
import type { PageHeaderProps } from './PageHeader.props';
import styles from './PageHeader.module.css';

export const PageHeader = ({
  title,
  rightSlot,
  size = 'lg',
  className,
}: PageHeaderProps) => {
  return (
    <header className={cn(styles.header, className)}>
      <h1 className={cn(styles.title, styles[size])}>{title}</h1>
      {rightSlot && <div className={styles.rightSlot}>{rightSlot}</div>}
    </header>
  );
};
