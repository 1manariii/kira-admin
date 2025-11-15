import { useNavigate } from 'react-router';
import Cookies from 'js-cookie';
import { ReferalNavBar, ReferalStatistics } from 'widgets/main-landing/slices';
import './ClientsLanding.scss';
import { useState, useEffect, useMemo } from 'react';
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
    const { userData } = useGetUser();

    const [viewToggle, setViewToggle] = useState<'line' | 'grid'>('grid');
    const [search, setSearch] = useState('');
    const [page, setPage] = useState(1);
    const [allClients, setAllClients] = useState<Client[]>([]);
    const [hasMore, setHasMore] = useState(true);

    const isAuthApp = Cookies.get('kira_access_token');

    const [filters, setFilters] = useState({
        paid: true,
        demo: true
    });
    const hasSearch = !!search.trim();
    // Загружаем ТОЛЬКО текущую страницу
    const { data: pageData, isLoading, isError, error } = useReferralClientList(
        page,
        15,
        hasSearch ? search.trim() : undefined
    );

    // Накапливаем клиентов при успешной загрузке новой страницы
    useEffect(() => {
        console.log('search')
        if (pageData?.results) {
            if (page === 1) {
                setAllClients(pageData.results);
            } else {
                setAllClients(prev => [...prev, ...pageData.results]);
            }
            setHasMore(page < pageData.num_pages);
        }
        // Если results пустой при page=1 — возможно, нет клиентов
        if (page === 1 && pageData?.results?.length === 0) {
            console.log('search 2')
            setAllClients([]);
            setHasMore(false);
        }
    }, [pageData, page]);

    const toggleViewListLine = (isLine?: boolean) => {
        setViewToggle(isLine ? 'line' : 'grid');
    };

    const onClickButton = () => {
        navigate('/registration/');
    };

    const handleLoadMore = () => {
        if (hasMore && !isLoading) {
            setPage(prev => prev + 1);
        }
    };

    // Сброс страницы при изменении поиска или фильтров
    useEffect(() => {
        console.log('clients', pageData, allClients)
        setPage(1);
        setAllClients(pageData?.results || []);
        setHasMore(true);
    }, [search, filters]); // если фильтры влияют на API — добавьте их сюда

    useEffect(() => {
        console.log('pageData', pageData)
        console.log('allClients', allClients)
        if (search !== '') {
            console.log('[viewToggle] resetting search from', `"${search}"`, 'to ""');
            setSearch('');
        }

        setAllClients(pageData?.results ? pageData?.results : [])
    }, [viewToggle]);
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
                        <div className='clients__list-grid container'>
                            <AddClientItem onClick={onClickButton} />
                            {allClients.map(client => (
                                <ClientItemGrid key={client.user_id} client={client} />
                            ))}
                        </div>
                    ) : (
                        <div className='clients__list-line container'>
                            <Button className='line-btn' onClick={onClickButton}>
                                Добавить клиента
                            </Button>
                            {allClients.map((client, i) => (
                                <ClientItemLine key={client.user_id} client={client} id={i + 1} />
                            ))}
                        </div>
                    )}

                    {/* Сообщения и лоадер */}
                    {isLoading && page === 1 && <Loader isFixed />}

                    {!isLoading && !isError && allClients.length === 0 && (
                        <div className='emptyproducts-wrapper container'>
                            <div className="emptyproducts-container">
                                <div className='emptyproducts-header'>
                                    <div className="emptyproducts-icon">!</div>
                                    <p className="emptyproducts-title">Ой-ой</p>
                                </div>
                                <div className="emptyproducts-content">
                                    <p className="emptyproducts-text">
                                        К сожалению, мы не нашли у вас клиентов
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    {isError && (
                        <div className='emptyproducts-wrapper container'>
                            <div className="emptyproducts-container">
                                <div className='emptyproducts-header'>
                                    <div className="emptyproducts-icon">!</div>
                                    <p className="emptyproducts-title">Ошибка</p>
                                </div>
                                <div className="emptyproducts-content">
                                    <p className="emptyproducts-text">
                                        {/* @ts-ignore */}
                                        {error.status === 404 ? (
                                            <>
                                                К сожалению, мы не нашли у вас клиентов
                                            </>
                                        ) : (
                                            <>
                                                {error?.message || 'Не удалось загрузить клиентов'}
                                            </>
                                        )}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Кнопка "Загрузить ещё" */}
                    {!isError && allClients.length > 0 && (
                        <div className='onshow-more__wrapper container'>
                            <div className='onshow-more__body'>
                                <ShowMore
                                    onClick={handleLoadMore}
                                    currentColor={hasMore && !isLoading}
                                    text={isLoading && page > 1 ? 'Загрузка...' : 'Загрузить ещё'}
                                />
                            </div>
                        </div>
                    )}
                </div>
            </div >

            {!isAuthApp && (
                <div className='profile-overlay fixed'>
                    <div className='profile-overlay-wrapper'>
                        <div className='profile-overlay-content'>
                            <p>
                                Необходимо
                                <SmartLink to={`/login?redirect_uri=partner`}> авторизоваться</SmartLink>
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
            )
            }
        </>
    );
};

export default ClientsLanding;