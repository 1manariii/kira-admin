import { FC, useEffect, useState } from "react";
import { TFeed } from "shared/services/types/feed.service";
import './TableMobile.scss'
import TableMobileItem from "./TableMobileItem";
import { DownloadMore } from "shared/ui/form/download-more";
import FirstModal from "features/profile/ui/source-static-modal/FirstModal";
import { MyOptionType } from "shared/ui/form/types";
interface IProps {
    data: TFeed.SelfProduct[];
    onClick: () => void;
    nextPage: boolean;
    currenciesData: MyOptionType[]
}

const TableModile: FC<IProps> = ({ data, onClick, nextPage, currenciesData}) => {
    const [isShowModal, setIsShowModal] = useState(false)
    const [editActiveItem, setEditActiveItem] = useState<null | number>(null)

    const onEditItem = (id: number | null) => {
        setEditActiveItem(id)
        setIsShowModal(true)
    }

    useEffect(() => {
        const appElement = document.querySelector('html') as HTMLElement;
        if (isShowModal) {
            appElement.style.overflowY = 'hidden';
        } else {
            appElement.style.overflowY = '';
        }

        return () => {
            appElement.style.overflowY = '';
        };
    }, [isShowModal])
    return (
        <>
            <div className="table-mobile__wrapper">
                <div className="table-mobile__list">
                    {data && data.map(item => (
                        <TableMobileItem item={item} onEditItem={() => onEditItem(item.id)} currenciesData={currenciesData} key={item.id} />
                    ))}
                </div>
                {nextPage && (
                    <DownloadMore onClick={onClick} />
                )}
            </div>
            <FirstModal show={isShowModal} setShow={() => setIsShowModal(false)} defaultStep={8} />
        </>
    )
}

export default TableModile;