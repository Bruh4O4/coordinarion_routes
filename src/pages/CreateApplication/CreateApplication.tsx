import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../../components/Button/Button";
import { Input } from "../../components/Input/Input";
import { Select } from "../../components/Select/Select";
import { Textarea } from "../../components/Textarea/Textarea";
import { PageHeader } from "../../layout/PageHeader/PageHeader";
import type { RequestType } from "../../types/interface";
import styles from './CreateApplication.module.css';

export function CreateApplication() {
    const navigate = useNavigate();

    const [type, setType] = useState<RequestType>('vacation');
    const [dateFrom, setDateFrom] = useState('');
    const [dateTo, setDateTo] = useState('');
    const [dailyAllowance, setDailyAllowance] = useState('');
    const [destination, setDestination] = useState('');
    const [reason, setReason] = useState('');
    // const [isSubmitting, setIsSubmitting] = useState(false);

    // const handleSubmit = async (e: React.FormEvent) => {
    //     e.preventDefault();
    //     if (dateFrom > dateTo) {
    //         alert('Дата окончания не может быть раньше даты начала');
    //         return;
    //     }

    //     const payload: CreateRequestDto = {
    //         type,
    //         dateFrom,
    //         dateTo,
    //         reason,
    //         ...(type === 'trip' && {
    //         dailyAllowance: Number(dailyAllowance),
    //         destination,
    //         }),
    //     };

    //     setIsSubmitting(true);
    //     try {
    //         await requestsApi.create(payload, auth?.user);
    //         navigate('/my-requests');
    //     } catch {
    //         alert('Ошибка при создании заявления');
    //     } finally {
    //         setIsSubmitting(false);
    //     }
    // };

    return (
    <div className={styles.main}>
        <PageHeader title="Создание заявления" />
        <form>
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
                    <div className={styles.together}>
                        <Input
                            type="number"
                            label="Суточные (₽)"
                            placeholder="от"
                            value={dailyAllowance}
                            onChange={(e) => setDailyAllowance(e.target.value)}
                            required
                        />
                        <Input
                            label="Суточные"
                            placeholder="до"
                            value={destination}
                            onChange={(e) => setDestination(e.target.value)}
                            required
                        />
                    </div>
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
                <Button variant="primary" type="submit" isLoading={false}>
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