import cn from 'classnames';
import type { InputProps } from './Input.props';
import styles from './Input.module.css';

export const Input = ({
  label,
  error,
  inputSize = 'md',
  variant = 'default',
  className,
  ...props
}: InputProps) => {
  return (
    <div className={cn(styles.field, className)}>
      {label && (
        <label
          className={cn(
            styles.label,
            styles[`${inputSize}Label`],
            variant === 'auth' && styles.authLabel
          )}
        >
          {label}
        </label>
      )}
      <div className={styles.wrapper}>
        <input
          className={cn(
            styles.control,
            styles[`${inputSize}Control`],
            variant === 'auth' && styles.authControl
          )}
          {...props}
        />
      </div>
      {error && <span className={styles.error}>{error}</span>}
    </div>
  );
};
