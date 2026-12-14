import { PageHeader } from '../../layout/PageHeader/PageHeader';
import { Button } from '../../components/Button/Button';
import { InfoField } from '../../components/InfoField/InfoField';
import { BarChart } from '../../modules/BarChart/BarChart';
import { Textarea } from '../../components/Textarea/Textarea';
import { useApprovalPage } from '../../helpers/useApprovalPage';
import styles from './ApprovalPage.module.css';

export const ApprovalPage = () => {
  const {
    request,
    comment,
    setComment,
    isLoading,
    isSubmitting,
    importanceLevel,
    goBackToList,
    handleDecision,
  } = useApprovalPage();

  if (isLoading) {
    return <p className={styles.emptyText}>Загрузка данных заявления...</p>;
  }

  if (!request) {
    return (
      <div>
        <p className={styles.emptyText}>Заявление не найдено</p>
        <Button variant="secondary" onClick={goBackToList}>
          Вернуться к списку
        </Button>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <PageHeader
        title={`Заявление #${request.number} / ${request.employee.fullName}`}
        size="md"
        rightSlot={
          <div className={styles.headerRight}>
            <Button variant="ghost" onClick={goBackToList} aria-label="Закрыть">
              ✕
            </Button>
          </div>
        }
      />

      <section>
        <h3 className={styles.sectionTitle}>Данные заявления</h3>
        <div className={styles.card}>
          <InfoField label="Сотрудник:" variant="moreSpace" value={request.employee.fullName} />
          <InfoField label="Отдел:" variant="moreSpace" value={request.employee.department} />
          <InfoField label="Должность:" variant="moreSpace" value={request.employee.position} />
          <InfoField
            label="Тип заявления:"
            variant="moreSpace"
            value={request.type === 'vacation' ? 'Отпуск' : 'Командировка'}
          />
          <InfoField label="Дата начала:" variant="moreSpace" value={request.dateFrom} />
          <InfoField label="Дата окончания:" variant="moreSpace" value={request.dateTo} />

          {request.type === 'trip' && (
            <>
              <InfoField label="Суточные:" variant="moreSpace" value={`${request.dailyAllowance} ₽`} />
              <InfoField label="Направление:" variant="moreSpace" value={request.destination} />
            </>
          )}

          <InfoField label="Причина:" variant="moreSpace" value={request.reason} />
        </div>
      </section>

      {request.analytics && (
        <div className={styles.analyticsGrid}>
          <section className={styles.analyticsSection}>
            <h3 className={styles.sectionTitle}>Статистика отсутствий</h3>
            <div className={styles.card}>
              <BarChart data={request.analytics.absenceStats} />
            </div>
          </section>

          <section className={styles.analyticsSection}>
            <h3 className={styles.sectionTitle}>Оценка влияния на работу</h3>
            <div className={styles.card}>
              <p className={styles.importanceText}>Этот сотрудник нужен на:</p>
              <p className={`${styles.importancePercent} ${styles[importanceLevel]}`}>{request.analytics.importancePercent}%</p>
              <p className={styles.recommendation}>{request.analytics.recommendationText}</p>
            </div>
          </section>
        </div>
      )}

      <section>
        <h3 className={styles.sectionTitle}>Комментарий</h3>
        <Textarea
            placeholder="Оставьте комментарий для сотрудника..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
        />
      </section>

      <div className={styles.actions}>
        <div className={styles.goodActions}>
          <Button
            variant="primary"
            size="md"
            disabled={isSubmitting}
            onClick={() => handleDecision('approved')}
          >
            Согласовать
          </Button>
          <Button
            variant="secondary"
            size="md"
            disabled={isSubmitting}
            onClick={() => handleDecision('revision')}
          >
            Отправить на доработку
          </Button>
        </div>
        <Button
          variant="withBorder"
          size="md"
          disabled={isSubmitting}
          onClick={() => handleDecision('rejected')}
        >
          Отказать
        </Button>
      </div>
    </div>
  );
};
