import styles from './InfoField.module.css'

interface InfoFieldProps {
  label: string;
  value: string | number | null | undefined;
  variant?: 'moreSpace' | ''
}

export function InfoField({ label, value, variant='' }: InfoFieldProps) {
    return (
        <div className={styles['infoField']}>
            <span className={`${styles['label']} ${styles[variant]}`}>{label}</span>
            <span className={styles['value']}>{value ?? '—'}</span>
        </div>
    );
}