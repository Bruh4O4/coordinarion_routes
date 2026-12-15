import { useNavigate, useParams } from "react-router-dom";
import { Button } from "../../components/Button/Button";
import { PageHeader } from "../../layout/PageHeader/PageHeader";
import styles from './ApplicationInfo.module.css'
import { InfoField } from "../../components/InfoField/InfoField";
import { useRequests } from "../../context/RequestsContext/useRequests";

export function ApplicationInfo() {
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();
    const { getRequestById, isLoading } = useRequests();

    const request = getRequestById(id);

    if (isLoading) {
        return <p>Загрузка...</p>;
    }

    if (!request) {
        return (
            <div className={styles.main}>
                <PageHeader title="Заявление не найдено" />
                <Button variant="withBorder" onClick={() => navigate('/employee/application')}>
                    Вернуться к списку
                </Button>
            </div>
        );
    }

    return (
        <div className={styles.main}>
            <PageHeader title={`Заявление №${id}`}/>

            <section className={styles.info}>
                <div className={styles.fields}>
                    <InfoField variant="moreSpace" label="Сотрудник:" value={request.employee.fullName} />
                    <InfoField variant="moreSpace" label="Отдел:" value={request.employee.department} />
                    <InfoField variant="moreSpace" label="Должность:" value={request.employee.position} />
                    <InfoField
                        variant="moreSpace"
                        label="Тип заявления:"
                        value={request.type == 'vacation' ? 'Отпуск' : 'Командировка'}
                    />
                    <InfoField variant="moreSpace" label="Даты:" value={`${request.dateFrom} - ${request.dateTo}`} />

                    {request.type === 'trip' && (
                        <>
                            <InfoField variant="moreSpace" label="Направление:" value={request.destination} />
                            <InfoField variant="moreSpace" label="Причина:" value={request.reason} />
                        </>
                    )}
                </div>
            </section>

            <div className={styles.btns}>
                <Button variant="primary" type="submit" isLoading={false} disabled>
                    Редактировать заявление
                </Button>
                <Button
                    type="button"
                    variant="withBorder"
                    onClick={() => navigate('/employee/application')}
                >
                    Назад
                </Button>
            </div>
        </div>
    );
}