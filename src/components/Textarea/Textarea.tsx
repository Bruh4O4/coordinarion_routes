import styles from './Textarea.module.css';
import type { TextareaProps } from './Textarea.props';

export function Textarea({
  label,
  error,
  className = '',
  ...props
}: TextareaProps) {
  return (
    <div className={`${styles.field} ${className}`}>
      {label && <label className={styles.label}>{label}</label>}
      <textarea
        className={styles.textarea}
        rows={5}
        {...props}
      />
      
      {error && <span className={styles.error}>{error}</span>}
    </div>
  );
}