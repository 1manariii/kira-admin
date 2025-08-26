import { FC } from "react";


interface ClientItemLineProps {
    id: number;
    name: string;
    dateReg: string;
    dateBuy: string;
    status: string;
    tariff: string;
}

const ClientItemLine: FC<ClientItemLineProps> = ({ id, name, dateReg, dateBuy, status, tariff }) => {
    return (
        <div className="clients__list-line-item">
            <div className="clients__list-line-item__id">
                {id}
            </div>
            <div className="clients__list-line-item__name">
                {name}
            </div>
            <div className="clients__list-line-item__datereg">
                {dateReg}
            </div>
            <div className="clients__list-line-item__datebuy">
                {dateBuy}
            </div>
            <div className="clients__list-line-item__status">
                {status}
            </div>
            <div className="clients__list-line-item__status">
                {tariff}
            </div>
            <div className="clients__list-line-item__actions">
                
            </div>
        </div>
    )
}

export default ClientItemLine;