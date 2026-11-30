import styles from './Notification.module.css';
import { PageHeader } from '../../layout/PageHeader/PageHeader';

export function Notification() {
    return (
        <>
            <PageHeader title="Уведомления" />
            <div className={styles.conteiner}>
                <h2>Уведомлений пока нет</h2>
            </div>
        </>
    )
}