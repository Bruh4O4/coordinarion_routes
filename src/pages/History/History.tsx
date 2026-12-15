import styles from './History.module.css';
import { useNavigate } from 'react-router-dom';
import { useRequests } from '../../context/RequestsContext/useRequests';
import { PageHeader } from '../../layout/PageHeader/PageHeader';
import { List } from '../../components/List/List';
import { RequestCard } from '../../modules/RequestCard/RequestCard';

export function History() {
    const navigate = useNavigate();
    const { requests, isLoading } = useRequests();

    const filterdReq = requests.filter((req) => req.status == 'approved' || req.status == 'rejected')

    if(filterdReq.length == 0) {
        return (
            <>
                <PageHeader title="История" />
                <div className={styles.conteiner}>
                    <h2>История пуста</h2>
                </div>
            </>
        )
    }
    
    return (
        <>
            <PageHeader title="История" />
            <List>
                { isLoading ? 
                    <p>Подождите...</p> :
                    filterdReq.map((card) => {
                        return (
                            <RequestCard
                                key={card.id}
                                request={card}
                                onClick={() => 
                                    navigate(`/employee/application/${card.id}`)
                                }
                            />
                        )
                    })
                }
            </List>
        </>
    )
}