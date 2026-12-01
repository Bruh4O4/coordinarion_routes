import cn from 'classnames';
import type { ButtonProps } from './Button.props';
import styles from './Button.module.css';

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled,
  className,
  ...props
}: ButtonProps) => {
  return (
    <button
      disabled={disabled || isLoading}
      className={cn(styles.btn, styles[variant], variant !== 'ghost' && styles[size], className)}
      {...props}
    >
      {isLoading ? 'Загрузка...' : children}
    </button>
  );
};