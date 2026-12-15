import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../../components/Button/Button";
import { Input } from "../../components/Input/Input";
import { Select } from "../../components/Select/Select";
import { Textarea } from "../../components/Textarea/Textarea";
import { PageHeader } from "../../layout/PageHeader/PageHeader";
import type { RequestType, RequestWithAnalytics } from "../../types/interface";
import styles from './CreateApplication.module.css';
import { useRequests } from "../../context/RequestsContext/useRequests";
import { useAuth } from "../../context/AuthContext";
import { useNotifications } from "../../context/NotifContext/useNotifications";

export function CreateApplication() {
    const navigate = useNavigate();
    const { addRequest } = useRequests();
    const { addNotification } = useNotifications();
    const { user } = useAuth();


    const [type, setType] = useState<RequestType>('vacation');
    const [dateFrom, setDateFrom] = useState('');
    const [dateTo, setDateTo] = useState('');
    const [destination, setDestination] = useState('');
    const [reason, setReason] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!user) {
            alert('Необходимо авторизоваться');
            return;
        }

        if (dateFrom > dateTo) {
            alert('Дата окончания не может быть раньше даты начала');
            return;
        }

        const requestNumber = String(Math.floor(10000 + Math.random() * 90000));
        const typeLabel = type === 'trip' ? 'Командировка' : 'Отпуск';

        const baseRequest = {
            id: `req-${Date.now()}`,
            number: requestNumber,
            status: 'in_approval' as const,
            currentStep: 1 as const,
            dateFrom,
            dateTo,
            comment: null,
            createdAt: new Date().toISOString(),
            employee: {
                id: user.id,
                fullName: user.fullName,
                department: user.department || 'Не указан',
                position: user.position || 'Не указана',
            },
        };

        const newRequest: RequestWithAnalytics =
            type === 'trip'
                ? {
                        ...baseRequest,
                        type: 'trip',
                        destination,
                        reason
                  }
                : {
                      ...baseRequest,
                      type: 'vacation',
                  };

        setIsSubmitting(true);
        try {
            await addRequest(newRequest);
            await addNotification(
                'in_approval',
                `Заявление #${requestNumber} (${typeLabel}) отправлено на рассмотрение.`
            );
            navigate('/employee/application');
        } catch {
            alert('Ошибка при создании заявления');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
    <div className={styles.main}>
        <PageHeader title="Создание заявления" />
        <form onSubmit={handleSubmit}>
            <Select
                label="Тип заявления"
                value={type}
                onChange={(e) => setType(e.target.value as RequestType)}
                options={[
                    { value: 'vacation', label: 'Отпуск' },
                    { value: 'trip', label: 'Командировка' },
                ]}
            />
            <div className={styles.together}>
                <Input
                    type="date"
                    label="Период с"
                    value={dateFrom}
                    onChange={(e) => setDateFrom(e.target.value)}
                    required
                />
                <Input
                    type="date"
                    label="Период по"
                    value={dateTo}
                    onChange={(e) => setDateTo(e.target.value)}
                    required
                />
            </div>

            {type === 'trip' && (
                <>
                    <Input
                        label="Направление"
                        placeholder="Город, организация"
                        value={destination}
                        onChange={(e) => setDestination(e.target.value)}
                        required
                    />
                    <Textarea
                        label="Причина"
                        placeholder="Опишите цель поездки"
                        value={reason}
                        onChange={(e) => setReason(e.target.value)}
                        required
                    />
                </>
            )}


            <div className={styles.btns}>
                <Button variant="primary" type="submit" isLoading={isSubmitting}>
                    Создать заявление
                </Button>
                <Button
                    type="button"
                    variant="withBorder"
                    onClick={() => navigate('/employee/application')}
                >
                    Отмена
                </Button>
            </div>
        </form>
    </div>
    );
}