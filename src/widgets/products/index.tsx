import { debounce } from '@mui/material';
import { useSettingTableStore } from '../../app/store';

import clsx from 'clsx';
import { VersionBlock } from '../../entities/version-block';
import { ButtonUp } from '../../features/button-up';
import { useCompanyTypes } from '../../features/company/api';
import { TableFilter, TableSettings } from '../../features/main/ui';
import {
	useGetProductCountry,
	useGetProductSupplier,
	useProductList
} from '../../features/product/api';
import { FilterProduct, StatsProduct } from '../../features/product/ui';
import { useGetTariff } from '../../features/tariff/api';
import {
	useGetCountries,
	useGetCountriesRegion,
	useGetCurrencies
} from '../../features/utils/api';
import {
	useContext,
	useEffect,
	useLayoutEffect,
	useRef,
	useState
} from 'react';
import { useForm } from 'react-hook-form';
import { useLocation, useNavigate } from 'react-router';
import CommonContext from '../../services/AuthContext';
import { useQueryParams, useQueryUrlHelper } from '../../shared/hooks';
import { TProduct, TSupplier } from '../../shared/services/types';
import { ShowMore } from '../../shared/ui/form/show-more';
import { Loader } from '../../shared/ui/loader';
import { CurrencyBlock } from '../currency-block';
import { createStringFromObject, getQueryParams } from './helpers';
import './ProductPage.scss';
import { TableProducts } from './table';
import { SearchIcon } from 'assets/search-bar-icons/SearchIcon';
import { SettingsSearchBarIcon } from 'assets/search-bar-icons/SettingsSearchBarIcon';
import { SortIcon } from 'assets/search-bar-icons/SortIcon';
import { MobSettingsSearchBarIcon } from 'assets/search-bar-icons/MobSettingsSearchBarIcon';

type TDistributerList = {
	name: string;
	help: string;
	value: TSupplier.SupplerType;
};

export const distributerList: TDistributerList[] = [
	{
		name: 'Дистрибьюторы',
		help: 'Дистрибьютор',
		value: 'DISTRIBUTOR'
	},
	{
		name: 'Сетевой магазин',
		value: 'CHAIN_STORE',
		help: 'Сетевой магазин'
	},
	{
		name: 'Дилер бренда',
		help: 'Дилер бренда',
		value: 'BRAND_DEALER'
	},
	{
		name: 'Оптовый магазин',
		value: 'WHOLE_SALER',
		help: 'Оптовый магазин'
	},
	{
		name: 'Интернет-магазин',
		value: 'WEB_STORE',
		help: 'Интернет-магазин'
	},

	{
		name: 'Агент',
		value: 'AGENT',
		help: 'Агент'
	},
	{
		name: 'Производители',
		help: 'Производитель',
		value: 'MANUFACTURER'
	}
];

const tableFields = [
	{ name: 'Страна', type: 'country_id', disabled: false },
	{ name: 'Артикул', type: 'article', disabled: true },
	{ name: 'Название', type: 'name', disabled: true },
	{ name: 'Бренд', type: 'brand' },
	{ name: 'Фотография', type: 'image' },
	{ name: 'Цена', type: 'prices' },
	{ name: 'Доступно', type: 'stock_available' },
	{ name: 'На складе', type: 'stock_quantity' },
	{ name: 'Транзит', type: 'transit_available' },
	{ name: 'Поставщик', type: 'supplier' }
];
const ProductPage = () => {
	const location = useLocation();
	const navigate = useNavigate();

	const { typesOptions: distributerList } = useCompanyTypes();
	const {
		product: { fields },
		onChangeFieldProduct
	} = useSettingTableStore();

	const refSearch = useRef<string>('');

	const params = useQueryParams() as any;

	const { queryStringToObject } = useQueryUrlHelper();

	const urlQuery = queryStringToObject('', [
		'supplier_type',
		'countries_ids',
		'stock_available'
	]) as any;

	const [searchText, setSearchText] = useState('');
	const [stockAvailable, setStockAvailable] = useState<number[]>(
		urlQuery?.stock_available || []
	);
	const [pagesData, setPagesData] = useState<any>();
	const [productsList, setProductsList] = useState<TProduct.Data[] | null>(
		null
	);

	const [emptyProducts, setEmptyProducts] = useState(false);
	const [openSidebar, setOpenSidebar] = useState(false);
	const [isEmptySearch, setIsEmptySearch] = useState(false);

	const defaultSort = { price: 'asc' };
	const defaultSortParams = params?.order_by
		? {
			[params?.order_by.replace('-', '')]: params?.order_by.includes('-')
				? 'desc'
				: 'asc'
		}
		: defaultSort;

	const [sortTable, setSortTable] =
		useState<Record<any, any>>(defaultSortParams);

	const isSearch = params?.search;

	const [openTableSettings, setOpenTableSettings] = useState(false);
	const { data, tariffName: tariff } = useGetTariff();

	const methods = useForm();

	const { authState, currentCurrency, tokenKira } = useContext(CommonContext);
	const { productList } = useProductList(params, 25, tokenKira);
	const { productCountry } = useGetProductCountry(params);
	const { productSupplier } = useGetProductSupplier(params);

	const { data: countries } = useGetCountries();
	const { regionGroup, countryList } = useGetCountriesRegion(productCountry);
	const { data: currencies } = useGetCurrencies();

	const [searchbarButtonsMob, setSearchbarButtonsMob] = useState(false);

	const currencyValue = currentCurrency.value || 'RUB';

	const [quantityParam, setQuantityParam] = useState<string[]>([]);
	const [hasWarehouse, setHasWarehouse] = useState<any>();

	const [countryParam, setCountryParam] = useState<string[]>([]);

	const [distributerParam, setDistributerParam] = useState<string[]>(
		urlQuery?.supplier_type || []
	);

	const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		const { value } = event.target;
		setSearchText(value);
	};

	const toggleSidebar = () => {
		setOpenSidebar(!openSidebar);
	};

	const toggleSearchbarButtonsMob = () => {
		setSearchbarButtonsMob(!searchbarButtonsMob);
	};

	const toggleTableSettings = () => {
		setOpenTableSettings(!openTableSettings);
	};

	const onQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const idQuantity = e.target.value;

		setQuantityParam((prev: string | string[]) => {
			if (prev === undefined) return prev;

			if (!Array.isArray(prev))
				return [prev].includes(idQuantity)
					? [prev].filter(id => id !== idQuantity)
					: [prev, idQuantity];

			return prev.includes(idQuantity)
				? prev.filter(id => id !== idQuantity)
				: [...prev, idQuantity];
		});
	};

	const onWareHouseChange = () => {
		setHasWarehouse((prev: any) => (!prev ? '0' : undefined));
	};

	const onCountryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const idCountry = e.target.value;
		setCountryParam(prev => {
			return prev.includes(idCountry)
				? prev.filter(id => id !== idCountry)
				: [...prev, idCountry];
		});
	};

	const debouncedSetSearchPath = useRef(
		debounce(() => {
			setSearchPath(refSearch.current);
		}, 1000)
	).current;

	const onChangeFilter = (type: string, value: any) => {
		if (type === 'country') {
			const idCountry = value.id;
			setCountryParam(prev => {
				return prev.includes(idCountry)
					? prev.filter(id => id !== idCountry)
					: [...prev, idCountry];
			});
		}
		if (type === 'distributer') {
			const idCountry = value.id;

			setDistributerParam(prev => {
				return prev.includes(idCountry)
					? prev.filter(id => id !== idCountry)
					: [...prev, idCountry];
			});
		}
		if (type === 'sort') {
			const idCountry = value.id;
			const name = idCountry.replace('-', '');
			const valueSort = idCountry.includes('-') ? 'desc' : 'asc';
			setSortTable({ [name]: valueSort });
		}
		if (type === 'warehouse') {
			const idCountry = +value.value;

			setStockAvailable(prev => {
				return prev.includes(idCountry)
					? prev.filter(id => id !== idCountry)
					: [...prev, idCountry];
			});
		}

		// debouncedSetSearchPath();
	};

	const onDistributerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const idCountry = e.target.value;
		setDistributerParam(prev => {
			return prev.includes(idCountry)
				? prev.filter(id => id !== idCountry)
				: [...prev, idCountry];
		});
	};
	const onWareHouseChangeCount = (value: any) => {
		const idCountry = +value.value;

		setStockAvailable(prev => {
			return prev.includes(idCountry)
				? prev.filter(id => id !== idCountry)
				: [...prev, idCountry];
		});
	};

	const onSettingsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const value = e.target.value;
		setOpenSidebar(false);
		onChangeFieldProduct(value);
	};

	const getProducts = async () => {
		if(typeof window === 'undefined') return 
		const currentPath = window.location.href.split('/') || '';
		const hasWareHouseUrl = getQueryParams()?.has_warehouse;
		const quantity = getQueryParams()?.quantity;

		const search = getQueryParams()?.search;
		setSearchText(decodeURI(search || '').replace('$', '#'));

		setQuantityParam(quantity || []);
		if (hasWareHouseUrl) setHasWarehouse(hasWareHouseUrl);

		if (currentPath.length < 4) {
			setProductsList(null);
			setPagesData(null);
		}
	};

	useEffect(() => {
		const { data, error } = productList;
		if (data?.results?.length && !error) {
			setEmptyProducts(false);
			setPagesData(data);

			setProductsList(data.results);
		} else if ((data?.results && error) || error) {
			setEmptyProducts(true);
			setPagesData(null);

			setProductsList(null);
		}
	}, [productList.data?.results, productList.error]);

	useLayoutEffect(() => {
		getProducts();
		setEmptyProducts(false);
		setIsEmptySearch(false);

		methods.setValue('maxPrice', params.max_price);
		methods.setValue('minPrice', params.min_price);
	}, [location.pathname, location.search]);

	useEffect(() => {
		const search = getQueryParams()?.search;
		const searchRes = (searchText || search)?.replace('#', '$');
		const [key, value] = (Object.entries(sortTable) || [])?.[0] || [];
		const newSort = value === 'asc' ? '' : '-';
		const orderBy = `${newSort}${key}`;

		const nav = {
			search: searchRes,
			currency_id: currencyValue,
			quantity: quantityParam,
			min_price: methods.getValues('minPrice'),
			max_price: methods.getValues('maxPrice'),
			has_warehouse: hasWarehouse,
			order_by: key ? orderBy : undefined,
			stock_available: stockAvailable,
			countries_ids:
				countryParam.length < (countries?.length || 0) &&
				countryParam.length &&
				countryParam,
			supplier_type:
				distributerParam?.length < (distributerList.length || 0) &&
				distributerParam?.length &&
				distributerParam
		};

		const navString = createStringFromObject(nav);
		const searchPath = `/search/?${navString}`;
		refSearch.current = searchPath;
	}, [
		currencyValue,
		quantityParam,
		hasWarehouse,
		distributerParam,
		countryParam,
		stockAvailable,
		sortTable,
		methods.watch('minPrice'),
		methods.watch('maxPrice')
	]);

	useLayoutEffect(() => {
		if (getQueryParams()?.search) {
			setSearchPath();
		}
	}, [currencyValue, !!getQueryParams()?.search]);

	const setSearchPath = (defaultSearchPath?: string) => {
		if (defaultSearchPath) {
			navigate(defaultSearchPath);
			return;
		}
		const search = getQueryParams()?.search;
		const searchRes = (searchText || search)?.replace('#', '$');

		setOpenTableSettings(false);
		setOpenSidebar(false);
		if (productList.isLoading) return;
		if (!search?.trim() && !searchText?.trim()) {
			return setIsEmptySearch(true);
		}
		setIsEmptySearch(false);
		const [key, value] = (Object.entries(sortTable) || [])?.[0] || [];

		const newSort = value === 'asc' ? '' : '-';
		const orderBy = key ? `${newSort}${key}` : undefined;

		const nav = {
			search: searchRes,
			currency_id: currencyValue,
			quantity: quantityParam,
			min_price: methods.getValues('minPrice'),
			max_price: methods.getValues('maxPrice'),
			has_warehouse: hasWarehouse,
			order_by: orderBy,
			stock_available: stockAvailable,
			countries_ids:
				countryParam.length < (countries?.length || 0) &&
				countryParam.length &&
				countryParam,
			supplier_type:
				distributerParam?.length < (distributerList.length || 0) &&
				distributerParam?.length &&
				distributerParam
		};

		const navString = createStringFromObject(nav);
		const searchPath = `/search/?${navString}`;

		navigate(searchPath);
	};

	const onClearFilter = (isNotSearch?: boolean) => {
		setSortTable(defaultSort);
		setCountryParam([]);
		setHasWarehouse(false);
		setStockAvailable([]);
		setDistributerParam([]);
		refSearch.current = '';
		if (!isNotSearch) {
			setSearchPath();
		}
	};
	useEffect(() => {
		if (location.pathname === '/search') {
			onClearFilter(true);
			setSearchText('');
		}
	}, [location]);

	const onSortTableProducts = (name: string) => {
		const newSort = sortTable[name]
			? { [name]: sortTable[name] === 'asc' ? 'desc' : 'asc' }
			: { [name]: 'asc' };

		setSortTable(newSort);
	};

	const distributorSearch = distributerList
		.map(v => ({ id: v.value, name: v.label! }))
		.filter(v => productSupplier?.map(item => item)?.includes(v.id.toString()));

	return (
		<section className='product-page'>
			<div className='container main'>
				{productList.isLoading && <Loader isFixed />}
				<div className='product-page__row '>
					<div className={'row container '}>
						<CurrencyBlock />
						<VersionBlock />
					</div>
					<div
						className={clsx(
							'product-searchbar',
							searchbarButtonsMob && 'index-top'
						)}
					>
						<form
							onSubmit={e => {
								e.preventDefault();
								setSearchPath();
							}}
						>
							<div className='product-searchbar-block'>
								<input
									value={searchText}
									onChange={handleSearchChange}
									type='text'
									placeholder='Введите артикул или часть названия'
									required
								/>
							</div>
							<div className='product-searchbar-buttons'>
								<button className='product-searchbar-button'>
									<SearchIcon />
								</button>
								<button
									type='button'
									className='product-searchbar-button '
									onClick={toggleTableSettings}
								>
									<SettingsSearchBarIcon />
								</button>
								<button
									type='button'
									className='product-searchbar-button mini forMini'
									onClick={toggleSidebar}
								>
									<SortIcon />
								</button>
								<button
									type='button'
									className={clsx(
										'product-searchbar-button settings-mob',
										searchbarButtonsMob && 'active'
									)}
									onClick={toggleTableSettings}
								>
									{/* <SettingsMobIcon /> */}
									<SettingsSearchBarIcon />
								</button>
							</div>
							<div
								className={clsx('overlay', searchbarButtonsMob && 'open')}
								onClick={toggleSearchbarButtonsMob}
							/>

							<div
								className={clsx(
									`searchbar-buttons-modal`,
									searchbarButtonsMob && 'show'
								)}
							>
								<button
									type='button'
									className='product-searchbar-button'
									onClick={toggleTableSettings}
								>
									<MobSettingsSearchBarIcon />
								</button>
							</div>
						</form>
					</div>

					<StatsProduct />

					{!!isSearch && (
						<FilterProduct
							onChange={onChangeFilter}
							params={urlQuery}
							onClear={onClearFilter}
							allCount={productList.data.count}
							methods={methods}
							countriesList={countryList}
							onSubmit={setSearchPath}
							suppliersList={distributorSearch}
						/>
					)}

					{!!isEmptySearch && (
						<p className='emptyproducts-message'>Заполните поле поиска</p>
					)}
					{!!countries && !!currencies && (
						<TableProducts
							isEmptySearch={!!params.search}
							onCountryChange={onCountryChange}
							distributerList={distributorSearch}
							countryList={countryList}
							countryParam={countryParam}
							distributerParam={distributerParam}
							onDistributorChange={onDistributerChange}
							onSubmit={() => setSearchPath()}
							authState={authState}
							countries={countries}
							currentCurrency={currentCurrency}
							data={data}
							sortTable={sortTable}
							onSortTableProducts={onSortTableProducts}
							tariff={tariff}
							settingsParam={fields}
							productsList={productsList || []}
						/>
					)}
					{!!emptyProducts && (
						<p className='emptyproducts-message'>
							К сожалению, по данному запросу не было найдено нужных вам товаров
						</p>
					)}

					{!!pagesData && (
						<div className='next-previous-page'>
							{productList.isFetching && !productList.isLoading && (
								<Loader isAbsolute isMini />
							)}

							{(productList.data.count || 0) >
								(productList.data.results?.length || 0) &&
								!!params.search && (
									<ShowMore
										onClick={() => {
											productList.fetchNextPage();
										}}
									/>
								)}
						</div>
					)}
					<TableFilter
						methods={methods}
						isOpen={openSidebar}
						toggleSidebar={toggleSidebar}
						onWareHouseChangeCount={onWareHouseChangeCount}
						hasWarehouse={hasWarehouse}
						onQuantityChange={onQuantityChange}
						onSubmit={() => {
							toggleSidebar()
							setSearchPath()
						}}
						onWareHouseChange={onWareHouseChange}
						quantityParam={quantityParam}
						countries={regionGroup}
						countryParam={countryParam}
						params={urlQuery}
						onCountryChange={onCountryChange}
						// @ts-ignore
						distributerList={distributerList}
						distributerParam={distributerParam}
						onDistributerChange={onDistributerChange}
					/>
					<TableSettings
						tableFields={tableFields}
						isOpen={openTableSettings}
						newSettingsParam={fields}
						onSettingsChange={onSettingsChange}
						toggleTableSettings={toggleTableSettings}
						onSubmit={() => {
							setSearchPath()
							setOpenSidebar(false)
						}}
					/>
				</div>
			</div>
			<ButtonUp />
		</section>
	);
};

export default ProductPage;
