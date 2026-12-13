import { PageHeader } from '../../layout/PageHeader/PageHeader';
import { Select } from '../../components/Select/Select';
import { Input } from '../../components/Input/Input';
import { RequestCard } from '../../modules/RequestCard/RequestCard';
import { List } from '../../components/List/List';
import type { VacationsProps } from './Vacations.props';
import { useVacations } from '../../helpers/useVacations';
import styles from './Vacations.module.css';

export const Vacations = ({ type }: VacationsProps) => {
  const {
    filteredRequests,
    dictionaries,
    isLoading,
    department,
    setDepartment,
    position,
    setPosition,
    search,
    setSearch,
    handleSelectRequest,
  } = useVacations(type);

  return (
    <div>
      <PageHeader title={type === 'vacation' ? 'Отпуска' : 'Командировки'} />


      <div className={styles.filters}>
        <Select
          label="Отдел"
          placeholder="Все отделы"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          options={dictionaries.departments.map((d) => ({ value: d, label: d }))}
        />
        <Select
          label="Должность"
          placeholder="Все должности"
          value={position}
          onChange={(e) => setPosition(e.target.value)}
          options={dictionaries.positions.map((p) => ({ value: p, label: p }))}
        />
        <Input
          label="Поиск по сотруднику"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <List>
        {isLoading ? (
          <p className={styles.emptyText}>Загрузка заявлений...</p>
        ) : filteredRequests.length === 0 ? (
          <p className={styles.emptyText}>Заявлений по выбранным фильтрам не найдено.</p>
        ) : (
          filteredRequests.map((req) => (
            <RequestCard
              key={req.id}
              // request={req}
              showEmployeeInfo
              onClick={() => handleSelectRequest(req.id)}
            />
          ))
        )}
        {/* массовка */}
        <RequestCard
          key={"2"}
          // request={req}
          showEmployeeInfo
          onClick={() => handleSelectRequest("1")}
        />
        <RequestCard
          key={"3"}
          // request={req}
          showEmployeeInfo
          onClick={() => handleSelectRequest("1")}
        />
        <RequestCard
          key={"4"}
          // request={req}
          showEmployeeInfo
          onClick={() => handleSelectRequest("1")}
        /> 
      </List>
    </div>
  );
};
