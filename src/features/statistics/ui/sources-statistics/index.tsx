import { useEffect, useMemo, useState } from 'react';
import { useAlertMessage, useRoleUser } from 'shared/hooks';
import { Button } from 'shared/ui/form/button';
import { Input } from 'shared/ui/form/input';
import { useForm } from 'react-hook-form';
import TableModile from './TableMobile/TableMobile';
import Table from './Table/Table';
import StatisticsDiagram from './StatisticsDiagram';
import FirstModal from 'features/profile/ui/source-static-modal/FirstModal';
import FeedService from 'shared/services/feed.service';
import { TFeed } from 'shared/services/types/feed.service';
import 'assets/Numbers';
import 'assets/input.scss';
import './SourcesStatistics.scss';
import 'features/auth/ui/AuthForm.scss';
import 'features/profile/ui/info/profile/ProfileInfo.scss';
import BannerSupport from 'entities/banner-support';
import { MyOptionType } from 'shared/ui/form/types';
import { useGetCountries, useGetCurrencies } from 'features/utils/api';
import { URL_SITE } from 'shared/constants/constants';
import SourcesStatisticsTitle from './SourcesStatisticsTitle';
import { useQuery } from '@tanstack/react-query';
import { Loader } from 'shared/ui/loader';
import { queryClient } from 'shared/libs/react-query';
import { TableSelfFilter } from './TableSelfFilter/TableSelfFilter';
import { useFeedActions } from 'features/feed/api';

const SourcesStatistics = () => {
	const { isOwnerCompany } = useRoleUser();
	const [isFilterMenuOpen, setIsFilterMenuOpen] = useState(false);
	const [isOpenPriceList, setIsOpenPriceList] = useState(false);
	const [currentPage, setCurrentPage] = useState(1);
	const [currenciesData, setCurrenciesData] = useState<MyOptionType[]>([]);
	const { control, watch } = useForm();
	const { addAlertMessage } = useAlertMessage()
	const { onCheckSupplier } = useFeedActions()
	const search = watch('search');
	const isMobile = window.innerWidth < 768;
	const [sortType, setSortType] = useState<'price' | '-price' | 'updated_at' | '-updated_at' | 'stock_available' | '-stock_available' | 'default'>('default');
	const [isSearching, setIsSearching] = useState(false);

	const onOpenAddPriceList = () => {
		onCheckSupplier.mutate(undefined, {
			onSuccess: () => {
				// Пользователь — поставщик → открываем форму
				setIsOpenPriceList(true);
			},
			onError: (error) => {
				if (error.message === 'Forbidden') {
					addAlertMessage('Вы не являетесь поставщиком', 'error');
				} else {
					addAlertMessage('Ошибка при проверке статуса поставщика', 'error');
					console.error('Ошибка:', error);
				}
			}
		});
	};
	// Загрузка товаров через useQuery
	const {
		data: selfProducts = { results: [], num_pages: 1 },
		isLoading,
		refetch
	} = useQuery<TFeed.ResultResponseSelfProduct>({
		queryKey: ['all self product list', currentPage, isMobile, sortType],
		queryFn: async () => {
			const orderByMobile = sortType === 'default' ? { page_size: 7, page: currentPage } : { page_size: 7, page: currentPage, order_by: sortType };
			const orderByDesktop = sortType === 'default' ? {} : { order_by: sortType };
			const params = isMobile ? orderByMobile : orderByDesktop;
			const res = await FeedService.getYourProducts(params);

			// На мобильной версии: если page > 1, добавляем к уже загруженным
			if (isMobile && currentPage > 1) {
				const previousData = queryClient.getQueryData<TFeed.ResultResponseSelfProduct>(['all self product list', currentPage - 1, isMobile]);

				return {
					...res,
					results: [...(previousData?.results || []), ...res.results]
				};
			}

			return res;
		},
		staleTime: 1000 * 60 * 5, // 5 минут
		gcTime: 1000 * 60 * 10, // 10 минут
		placeholderData: (prevData) => prevData, // сохраняет предыдущие данные при пагинации
	});

	// Поиск товаров
	const {
		data: searchResults = { results: [], num_pages: 1 },
		refetch: refetchSearch
	} = useQuery<TFeed.ResultResponseSelfProduct>({
		queryKey: ['self product search', search],
		queryFn: () => FeedService.getYourProducts({ search }),
		enabled: !!search,
	});

	// Загрузка товаров
	const onSearch = () => {
		if (search) {
			setIsSearching(true);
			refetchSearch();
		} else {
			setIsSearching(false); // Возвращаемся к основному списку
		}
	};

	useEffect(() => {
		setIsSearching(false);
	}, [search])

	const handleLoadMore = () => {
		if (currentPage < selfProducts.num_pages) {
			setCurrentPage(prev => prev + 1);
		}
	};

	// Подготовка данных для ReactSelect
	const { data: dataCurrencies } = useGetCurrencies();
	const { data: dataCountries } = useGetCountries();

	useEffect(() => {
		if (dataCurrencies && dataCountries) {
			const currenciesResponseData = dataCurrencies.map(i => {
				const foundFlag = dataCountries.find(k => k.id === i.country_id);
				return {
					value: i.country_id,
					label: i.id,
					flag: URL_SITE + foundFlag?.flag
				};
			});
			setCurrenciesData(currenciesResponseData);
		}
	}, [dataCurrencies, dataCountries]);
	// Блокировка скролла

	useEffect(() => {
		const appElement = document.querySelector('html') as HTMLElement;
		if (isOpenPriceList) {
			appElement.style.overflowY = 'hidden';
		} else {
			appElement.style.overflowY = '';
		}
		return () => {
			appElement.style.overflowY = '';
		};
	}, [isOpenPriceList]);

	return (
		<>
			<FirstModal show={isOpenPriceList} setShow={() => setIsOpenPriceList(false)} defaultStep={1} />

			<div className="sources-statistics">
				<div className="profile-container">
					<SourcesStatisticsTitle onClick={onOpenAddPriceList} />

					<div className="sources-statistics-list-block">
						<div className="sources-statistics-list-block-filter">
							<Input
								control={control}
								name="search"
								label="Введите название товара"
								endIcon={
									<svg onClick={() => {
										if (search.length > 0) {
											onSearch()
										}
									}} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
										<path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
									</svg>
								}
							/>

							<Button mode="outline" className='sources-statistics-list-block-filter-btn'
								onClick={() => setIsFilterMenuOpen(!isFilterMenuOpen)}
							>
								<svg xmlns="http://www.w3.org/2000/svg" width="14" height="15" viewBox="0 0 14 15" fill="none">
									<path d="M10.0625 11.875L10.0625 10.4167M10.0625 3.125L13.125 6.13281M10.0625 3.125L7 6.13281M10.0625 3.125L10.0625 8.22917" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"></path>
									<path d="M3.9375 11.875L7 8.86719M3.9375 11.875L0.875 8.86719M3.9375 11.875L3.9375 6.77083M3.9375 3.125V4.58333" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"></path>
								</svg>
							</Button>
						</div>
						{isLoading ? (
							<Loader isStatic isMini />
						) : (
							<>
								{isMobile ? (
									<TableModile
										data={isSearching ? searchResults.results : selfProducts.results}
										onClick={handleLoadMore}
										nextPage={currentPage < selfProducts.num_pages}
										currenciesData={currenciesData}
									/>
								) : (
									<Table
										data={isSearching ? searchResults.results : selfProducts.results}
										currenciesData={currenciesData}
									/>
								)}
							</>
						)}
					</div>
				</div>
				<StatisticsDiagram />
			</div>

			<div className="sources-statistics-support">
				<BannerSupport />
			</div>
			<TableSelfFilter isOpen={isFilterMenuOpen} onSubmit={() => setIsFilterMenuOpen(false)} toggleSidebar={() => setIsFilterMenuOpen(false)} setSortType={setSortType} />
		</>
	);
};

export default SourcesStatistics;