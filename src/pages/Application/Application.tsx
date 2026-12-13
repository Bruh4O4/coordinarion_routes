// import styles from './Application.module.css';
import { List } from "../../components/List/List";
import { RequestCard } from "../../modules/RequestCard/RequestCard";
import { PageHeader } from '../../layout/PageHeader/PageHeader';
import { useNavigate } from "react-router-dom";
import { Button } from "../../components/Button/Button";
import add from "../../assets/add.svg";

const onClick = () => {

}

export function Application() {
    const navigate = useNavigate();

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
                <RequestCard onClick={onClick}></RequestCard>
                <RequestCard onClick={onClick}></RequestCard>
                <RequestCard onClick={onClick}></RequestCard>
                <RequestCard onClick={onClick}></RequestCard>
                <RequestCard onClick={onClick}></RequestCard>
                <RequestCard onClick={onClick}></RequestCard>
            </List>
        </>
    )
}