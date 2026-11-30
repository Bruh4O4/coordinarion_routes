import { useNavigate, useParams } from "react-router-dom";
import { Button } from "../../components/Button/Button";
import { PageHeader } from "../../layout/PageHeader/PageHeader";
import styles from './ApplicationInfo.module.css'
import { InfoField } from "../../components/InfoField/InfoField";

export function ApplicationInfo() {
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();

    return (
        <div className={styles.main}>
            <PageHeader title={`Заявление №${id}`}/>

            <section className={styles.info}>
                <div className={styles.fields}>
                    <InfoField variant="moreSpace" label="Сотрудник:" value={'request.employee.fullName'} />
                    <InfoField variant="moreSpace" label="Отдел:" value={'request.employee.department'} />
                    <InfoField variant="moreSpace" label="Должность:" value={'request.employee.position'} />
                    <InfoField
                        variant="moreSpace"
                        label="Тип заявления:"
                        value={''}
                    />
                    <InfoField variant="moreSpace" label="Даты:" value={'request.dateFrom - request.dateTo'} />

                    {/* {request.type === 'trip' && (
                        <>
                            <InfoField variant="moreSpace" label="Суточные" value={`${'request.dailyAllowance'} ₽`} />
                            <InfoField variant="moreSpace" label="Направление" value={'request.destination'} />
                            <InfoField variant="moreSpace" label="Причина" value={'request.reason'} />
                        </>
                    )} */}
                </div>
            </section>

            <div className={styles.btns}>
                <Button variant="primary" type="submit" isLoading={false}>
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