import { useNavigate } from 'react-router';
import Cookies from 'js-cookie';
import { ReferalNavBar, ReferalStatistics } from 'widgets/main-landing/slices';
import './ClientsLanding.scss';
import { useState } from 'react';
import AddClientItem from './slices/AddClientItem';
import FilterClients from './slices/FilterClients';
import ClientItemGrid from './slices/ClientItemGrid';
import ClientItemLine from './slices/ClientItemLine';
import { Button } from 'shared/ui/form/button';
import { Client } from 'shared/services/types/referral.types';
import { ShowMore } from 'shared/ui/form/show-more';
import { useReferralClientList } from 'features/referral/api';
import 'widgets/user-profile/navigation/ProfileNav.scss'
import { CloseIconJSX } from 'shared/assets/svg/common';
import { SmartLink } from 'shared/ui/smart-link';
import { useGetUser } from 'features/profile/api';
import 'app/styles/App.scss'
import { Loader } from 'shared/ui/loader';
const ClientsLanding = () => {
    const navigate = useNavigate();
    const { userData } = useGetUser()
    const [viewToggle, setViewToggle] = useState<'line' | 'grid'>('grid');
    const [search, setSearch] = useState('');
    const [page, setPage] = useState(1);
    const isAuthApp = Cookies.get('kira_access_token');
    const [filters, setFilters] = useState({
        paid: true,
        demo: true
    });
    const { data: clientsData, isLoading, isError, error } = useReferralClientList(
        page,
        15,
        search.trim() ? search.trim() : undefined
    );


    const toggleViewListLine = (isLine?: boolean) => {
        setViewToggle(isLine ? 'line' : 'grid');
    };

    const onClickButton = () => {
        navigate('/registration/');
    };

    const handleLoadMore = () => {
        if (clientsData && page < clientsData.num_pages) {
            setPage(prev => prev + 1);
        }
    };

    const clients: Client[] = clientsData?.results || [];

    return (
        <>
            <div className="clients__wrapper">
                <div className='clients__body'>
                    <ReferalNavBar />

                    <ReferalStatistics />
                    <FilterClients
                        toggleViewListLine={toggleViewListLine}
                        viewToggle={viewToggle}
                        filters={filters}
                        setFilters={setFilters}
                        onSearchChange={setSearch}
                    />


                    {/* Список клиентов */}

                    {viewToggle === 'grid' ? (
                        <>
                            <div className='clients__list-grid container'>
                                <AddClientItem onClick={onClickButton} />
                                {clients.map(client => (
                                    <ClientItemGrid key={client.user_id} client={client} />
                                ))}
                            </div>
                            {isLoading ? (
                                <Loader isFixed />
                            ) : isError ? (
                                <div className='emptyproducts-wrapper container'>
                                    <div className="emptyproducts-container">
                                        <div className='emptyproducts-header'>
                                            <div className="emptyproducts-icon">!</div>
                                            <p className="emptyproducts-title">Окак</p>
                                        </div>
                                        <div className="emptyproducts-content">
                                            <p className="emptyproducts-text">
                                                К сожалению, мы не нашли у вас клиентов
                                            </p>
                                            {/* <ol className="emptyproducts-list">
                                    <li>Попробуйте сменить раскладку или изменить свой запрос (Напишите артикул товара или марку/модель).</li>
                                    <li>Напишите в поддержку — какой товар вы ищете, а мы найдём для вас поставщиков.</li>
                                </ol> */}
                                        </div>
                                    </div>
                                </div>
                            ) : clients.length === 0 && (
                                <div className='emptyproducts-wrapper container'>
                                    <div className="emptyproducts-container">
                                        <div className='emptyproducts-header'>
                                            <div className="emptyproducts-icon">!</div>
                                            <p className="emptyproducts-title">Окак</p>
                                        </div>
                                        <div className="emptyproducts-content">
                                            <p className="emptyproducts-text">
                                                К сожалению, мы не нашли у вас клиентов
                                            </p>
                                            {/* <ol className="emptyproducts-list">
                                    <li>Попробуйте сменить раскладку или изменить свой запрос (Напишите артикул товара или марку/модель).</li>
                                    <li>Напишите в поддержку — какой товар вы ищете, а мы найдём для вас поставщиков.</li>
                                </ol> */}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </>
                    ) : (
                        <div className='clients__list-line container'>
                            <Button className='line-btn' onClick={onClickButton}>
                                Добавить клиента
                            </Button>
                            {clients.map((client, i) => (
                                <ClientItemLine key={client.user_id} client={client} id={i + 1} />
                            ))}
                            {isLoading ? (
                                <Loader isFixed />
                            ) : isError ? (
                                <div className='emptyproducts-wrapper container'>
                                    <div className="emptyproducts-container">
                                        <div className='emptyproducts-header'>
                                            <div className="emptyproducts-icon">!</div>
                                            <p className="emptyproducts-title">Окак</p>
                                        </div>
                                        <div className="emptyproducts-content">
                                            <p className="emptyproducts-text">
                                                К сожалению, мы не нашли у вас клиентов
                                            </p>
                                            {/* <ol className="emptyproducts-list">
                                    <li>Попробуйте сменить раскладку или изменить свой запрос (Напишите артикул товара или марку/модель).</li>
                                    <li>Напишите в поддержку — какой товар вы ищете, а мы найдём для вас поставщиков.</li>
                                </ol> */}
                                        </div>
                                    </div>
                                </div>
                            ) : clients.length === 0 && (
                                <div className='emptyproducts-wrapper container'>
                                    <div className="emptyproducts-container">
                                        <div className='emptyproducts-header'>
                                            <div className="emptyproducts-icon">!</div>
                                            <p className="emptyproducts-title">Окак</p>
                                        </div>
                                        <div className="emptyproducts-content">
                                            <p className="emptyproducts-text">
                                                К сожалению, мы не нашли у вас клиентов
                                            </p>
                                            {/* <ol className="emptyproducts-list">
                                    <li>Попробуйте сменить раскладку или изменить свой запрос (Напишите артикул товара или марку/модель).</li>
                                    <li>Напишите в поддержку — какой товар вы ищете, а мы найдём для вас поставщиков.</li>
                                </ol> */}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Пагинация */}
                    {!isError && (
                        <div className='onshow-more__wrapper container'>
                            <div className='onshow-more__body'>
                                <ShowMore
                                    onClick={handleLoadMore}
                                    currentColor={!!(clientsData && page < clientsData.num_pages)}
                                    text='Загрузить ещё'
                                />
                            </div>
                        </div>
                    )}
                </div>
            </div>
            {!isAuthApp && (
                <div className='profile-overlay fixed'>
                    <div className='profile-overlay-wrapper'>
                        <div className='profile-overlay-content'>
                            <p>
                                Необходимо
                                <SmartLink to='/login'> авторизоваться</SmartLink>
                            </p>
                        </div>
                        <div className='profile-overlay-close'>
                            <p>
                                <button onClick={() => navigate(-1)}>
                                    <CloseIconJSX />
                                </button>
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default ClientsLanding;