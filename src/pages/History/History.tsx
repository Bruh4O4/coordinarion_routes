import styles from './History.module.css';
import { PageHeader } from '../../layout/PageHeader/PageHeader';

export function History() {
    return (
        <>
            <PageHeader title="История" />
            <div className={styles.conteiner}>
                <h2>История пуста</h2>
            </div>
        </>
    )
}