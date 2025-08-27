import AddSquareIcon from "assets/AddSquareIcon";
import { FC } from "react";
import { useNavigate } from "react-router";

interface IProps {
    onClick: () => void
}

const AddClientItem:FC<IProps> = ({onClick}) => {
    return (
        <div className="clients__list-grid-item">
            <button className="clients__list-grid-item__addclient-button" onClick={onClick}>
                <AddSquareIcon />
                Добавить клиента
            </button>
        </div>
    );
}

export default AddClientItem;