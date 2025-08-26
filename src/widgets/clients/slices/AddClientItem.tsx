import AddSquareIcon from "assets/AddSquareIcon";
import { FC } from "react";

interface IProps {
    // Define any props if needed
}

const AddClientItem:FC<IProps> = () => {
    return (
        <div className="clients__list-grid-item">
            <button className="clients__list-grid-item__addclient-button">
                <AddSquareIcon />
                Добавить клиента
            </button>
        </div>
    );
}

export default AddClientItem;