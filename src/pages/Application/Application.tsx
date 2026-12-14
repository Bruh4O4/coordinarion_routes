// import styles from './Application.module.css';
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
                    requests.map((card) => {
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