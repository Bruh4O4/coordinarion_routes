import styles from './Application.module.css';
import { List } from "../../components/List/List";
import { RequestCard } from "../../modules/RequestCard/RequestCard";
import { PageHeader } from '../../layout/PageHeader/PageHeader';
import { useNavigate } from "react-router-dom";
import { Button } from "../../components/Button/Button";
import add from "../../assets/add.svg";
import { useRequests } from "../../context/RequestsContext/useRequests";

export function Application() {
    const navigate = useNavigate();
    const { requests, isLoading } = useRequests();

    const filterdReq = requests.filter((req) => req.status != 'approved' && req.status != 'rejected')

    if(filterdReq.length == 0) {
        return (
            <>
                <PageHeader title="История" />
                <div className={styles.conteiner}>
                    <h2>Заявлений пока нет</h2>
                </div>
            </>
        )
    }

    return (
        <>
            <PageHeader
                title='Заявления'
                rightSlot={
                    <Button 
                        onClick={() => navigate('/create-application')}
                        variant="ghost"
                    ><img src={add} alt="" /></Button>
                }
            />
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