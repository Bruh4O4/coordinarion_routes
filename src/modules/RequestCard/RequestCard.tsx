import styles from './RequestCard.module.css';
import type { AppRequest } from '../../types/interface';
import { InfoField } from '../../components/InfoField/InfoField';
import { Status } from '../../components/Status/Status';

interface RequestCardProps {
  request: AppRequest;
  showEmployeeInfo?: boolean;
  onClick: () => void;
}

export function RequestCard(
    { request, showEmployeeInfo = false, onClick }: RequestCardProps
) {
    return (
        <div className={styles.card} onClick={onClick}>
            <div className={styles.allFields}>
                <div className={styles.fields}>
                    {showEmployeeInfo ? (
                        <InfoField label="Сотрудник:" value={request.employee.fullName} />
                    ) : (
                        <InfoField
                            label="Тип:"
                            value={request.type === 'vacation' ? 'Отпуск' : 'Командировка'}
                        />
                    )}
                    <InfoField label="Даты:" value={`${request.dateFrom} - ${request.dateTo}`} />
                </div>
            </div>
        <Status status={request.status} />
        </div>
    );
}