import AddSquareIcon from "assets/AddSquareIcon";
import { FC } from "react";
import { useNavigate } from "react-router";

interface IProps {
    onClickButton: () => void
}

const AddClientItem:FC<IProps> = ({onClickButton}) => {
    return (
        <div className="clients__list-grid-item">
            <button className="clients__list-grid-item__addclient-button" onClick={onClickButton}>
                <AddSquareIcon />
                Добавить клиента
            </button>
        </div>
    );
}

export default AddClientItem;