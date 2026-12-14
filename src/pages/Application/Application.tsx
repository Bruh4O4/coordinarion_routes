// import styles from './Application.module.css';
import { List } from "../../components/List/List";
import { RequestCard } from "../../modules/RequestCard/RequestCard";
import { PageHeader } from '../../layout/PageHeader/PageHeader';
import { useNavigate } from "react-router-dom";
import { Button } from "../../components/Button/Button";
import add from "../../assets/add.svg";
import { useEffect, useState } from "react";
import { getMockRequests } from "../../api/mockApi";
import type { RequestWithAnalytics } from "../../types/interface";

export function Application() {
    const navigate = useNavigate();
    const [requests, setRequests] = useState<RequestWithAnalytics[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    
    useEffect(() => {
        let isMounted = true;
        Promise.all([getMockRequests()])
            .then(([reqsData]) => {
            if (!isMounted) return;
            setRequests(reqsData);
            })
            .finally(() => {
            if (isMounted) setIsLoading(false);
            });

        return () => {
            isMounted = false;
        };
    }, []);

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