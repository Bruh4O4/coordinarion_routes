import cn from 'classnames';
import type { SelectProps } from './Select.props';
import styles from './Select.module.css';

export const Select = ({
  label,
  options,
  placeholder,
  className,
  ...props
}: SelectProps) => {
  return (
    <div className={cn(styles.field, className)}>
      {label && <label className={styles.label}>{label}</label>}
      <select className={styles.control} {...props}>
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
};
