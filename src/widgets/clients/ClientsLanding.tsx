import { useNavigate } from 'react-router';
import Cookies from 'js-cookie';
import { ReferalNavBar, ReferalStatistics } from 'widgets/main-landing/slices';
import './ClientsLanding.scss';
import { ShowMore } from 'shared/ui/form/show-more';
import AddClientItem from './slices/AddClientItem';
import FilterClients from './slices/FilterClients';
import ClientItemGrid from './slices/ClientItemGrid';
import { useState } from 'react';
import ClientItemLine from './slices/ClientItemLine';
import { Button } from 'shared/ui/form/button';
import AddSquareIcon from 'assets/AddSquareIcon';

const ClientsLanding = () => {
    const navigate = useNavigate();
    const token = Cookies.get('kira_access_token');
    const [viewToggle, setViewToggle] = useState<'line' | 'grid'>('grid');
    const toggleViewListLine = (isLine?: boolean) => {
        setViewToggle(isLine ? 'line' : 'grid');
    };

    const onClickButton = () => {
        navigate('/registration/')
    }
    return (
        <div className="clients__wrapper">
            <div className='clients__body'>
                <ReferalNavBar />
                <FilterClients toggleViewListLine={toggleViewListLine} viewToggle={viewToggle} />
                <ReferalStatistics />
                {viewToggle === 'grid' ? (
                    <div className='clients__list-grid container'>
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].map(() => (
                            <ClientItemGrid
                                companyName="BORCHE Machinery Co.,Ltd в СНГ"
                                paidUntil="27.07.2025"
                                tariff="Индивидуальный"
                                registrationDate="09.09.2023"
                                status="10 658 RUB"
                                contactPerson="Станислав Римша"
                                phone="+7 (927) 789 - 91 - 98"
                                email="rimsha.stanislav@mail.ru"
                            />
                        ))}
                        <AddClientItem onClick={onClickButton} />
                    </div>
                ) : (
                    <div className='clients__list-line container'>
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].map((id) => (
                            <ClientItemLine
                                id={id}
                                name="BORCHE Machinery Co.,Ltd в СНГ"
                                dateBuy="27.07.2025"
                                tariff="Индивидуальный"
                                dateReg="09.09.2023"
                                status="10 658 RUB"
                            // contactPerson="Станислав Римша"
                            // phone="+7 (927) 789 - 91 - 98"
                            // email="rimsha.stanislav@mail.ru"
                            />
                        ))}
                    </div>
                )}

                <div className='onshow-more__wrapper'>
                    <div className='onshow-more__body'>
                        {viewToggle === 'grid' ? (
                            <ShowMore
                                onClick={() => {

                                }}
                                currentColor={true}
                                text='Загрузить ещё'
                            />

                        ) : (
                            <>
                                <ShowMore
                                    onClick={() => {

                                    }}
                                    currentColor={true}
                                    text='Загрузить ещё'
                                />
                                <Button className='line-btn' onClick={onClickButton}>
                                    {/* <AddSquareIcon /> */}
                                    Добавить клиента
                                </Button>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};


export default ClientsLanding;