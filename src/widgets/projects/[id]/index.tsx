import { useSettingTableStore } from '../../../app/store';
import { getSupplerIcon } from '../../../assets/SupplersIcons';
import { useCompanyTypes } from '../../../features/company/api';
import { TableFilter, TableSettings } from '../../../features/main/ui';
import { PickPartnerModal } from '../../../features/partners/ui';
import { useGetProject, useGetProjectInfo } from '../../../features/projects/api/useGetProjects';
import { useProjectByIdActions } from '../../../features/projects/api/useProjectByIdActions';
import ProductsAmount from '../../../features/projects/ui/product-amount';
import { useGetTariff } from '../../../features/tariff/api/useGetTariff';
import {
	useGetCountries,
	useGetCountriesRegion,
	useGetCurrencies
} from '../../../features/utils/api';
import fileDownload from 'js-file-download';
import { FC, useEffect, useRef, useState } from 'react';
import { ColorResult } from 'react-color';
import pkg from 'react-color';
import { useLocation, useNavigate, useParams } from 'react-router';
import { Link } from 'react-router';
import { axiosInstance } from '../../../shared/api';
import { countryCodeName, URL_SITE } from '../../../shared/constants/constants';
import {
	useAlertMessage,
	useOutsideClick,
	useValueCurrency
} from '../../../shared/hooks';
import { TProject } from '../../../shared/services/types/project.types';
import { TextToggle } from '../../../shared/ui/collapsible';
import { Loader } from '../../../shared/ui/loader';
import { PromptText } from '../../../shared/ui/prompt-text';
import { StarInfo } from '../../products/table/slices';
import { SmartLink } from '../../../shared/ui/smart-link';
import './ProjectPage.scss';
import { SettingsSearchBarIcon } from 'assets/search-bar-icons/SettingsSearchBarIcon';
import { SortIcon } from 'assets/search-bar-icons/SortIcon';
import { SettingsPaletteIcon } from 'assets/search-bar-icons/SettingsPaletteIcon';
import { CommentIcon } from 'assets/search-bar-icons/CommentIcon';
import { TrashIcon } from 'assets/search-bar-icons/TrashIcon';


const {TwitterPicker} = pkg;

const tableFields = [
	{ name: 'Страна', type: 'country_id', disabled: false },
	{ name: 'Артикул', type: 'article', disabled: true },
	{ name: 'Название', type: 'name', disabled: true },
	{ name: 'Цена', type: 'prices' },
	{ name: 'Доступно', type: 'stock_available' },
	{ name: 'На складе', type: 'stock_quantity' },
	{ name: 'Транзит', type: 'transit_available' },
	{ name: 'Поставщик', type: 'supplier' }
];

interface IProps {
	id: string
}

const ProjectPage:FC<IProps> = (param) => {
	const [projectInfo, setProjectInfo] = useState<TProject.Data>();
	const [id, setId] = useState<number>();
	const commentRef = useRef<HTMLInputElement>(null);
	const navigate = useNavigate();
	const location = useLocation();
	const { addAlertMessage } = useAlertMessage();

	const {
		project: { fields },
		onChangeFieldProject
	} = useSettingTableStore();

	const projectId = Number(param.id);

	const [filter, setFilter] = useState<any>();
	const { data: dataProj, isLoading } = useGetProjectInfo(projectId, filter);
	const { addComment, updateProject, deleteProduct } = useProjectByIdActions(
		dataProj?.id
	);

	const toggleChoosePartner = () => {
		if (dataProj?.project_products === null || 
			dataProj?.project_products.length === 0
		) {
			addAlertMessage('В папке нет товаров', 'success')
		} else {
			setId(projectInfo?.id);
			setOpenChoosePartner(true);
		}
	};

	const [projectsProductsList, setProjectsProductsList] =
		useState<TProject.ProjectProduct[]>();
	const [openComments, setOpenComments] = useState(false);
	const [openChoosePartner, setOpenChoosePartner] = useState(false);
	const [openPicker, setOpenPicker] = useState(false);
	const [color, setColor] = useState<string>();

	const { ref } = useOutsideClick(() => setOpenPicker(false));
	const { getCurrencyCounty, currency } = useValueCurrency();

	const { data: currencies } = useGetCurrencies();
	const { data: countries } = useGetCountries();
	const { regionGroup } = useGetCountriesRegion();

	const togglePicker = () => {
		setOpenPicker(!openPicker);
	};

	const [openTableSettings, setOpenTableSettings] = useState(false);

	const defaultSettings = [
		'country_id',
		'article',
		'id',
		'name',
		'prices',
		'stock_available',
		'supplier'
	];
	const { typesOptions: distributerList } = useCompanyTypes();
	const { tariffName, isPending } = useGetTariff();

	const [settingsParam, setSettingsParam] = useState(defaultSettings);
	const [openSidebar, setOpenSidebar] = useState(false);
	const [quantityParam, setQuantityParam] = useState(['']);
	const [hasWarehouse, setHasWarehouse] = useState('');
	const [countryParam, setCountryParam] = useState<any>([]);

	const [distributerParam, setDistributerParam] = useState(
		distributerList.map(v => v.value.toString())
	);

	// Функция для форматирования длинной суммы с обрезкой
	const formatLongSum = (sum: string | number | undefined) => {
		if (!sum) {
			return '0';
		}
		const strSum = String(sum);
		if (strSum.length > 11) {
			return (
				<div className='long-sum-container'>
					<span>{strSum.substring(0, 11)}...</span>
					<span className='long-sum-tooltip'>{strSum}</span>
				</div>
			);
		}
		return strSum;
	};

	const onQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const idCountry = e.target.value;
		if (idCountry === 'all') return setQuantityParam([]);

		setQuantityParam(prev => {
			return prev.includes(idCountry)
				? prev.filter(id => id !== idCountry)
				: [...prev, idCountry];
		});
	};

	const onWareHouseChange = () => {
		setHasWarehouse(prev => (prev === '1' ? '0' : '1'));
	};

	const onCountryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const idCountry = e.target.value;
		setCountryParam((prev: any) => {
			return prev.includes(idCountry)
				? prev.filter((id: string) => id !== idCountry)
				: [...prev, idCountry];
		});
	};

	const toggleSidebar = () => {
		setOpenSidebar(!openSidebar);
	};

	const onSettingsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const value = e.target.value;

		onChangeFieldProject?.(value);
	};

	const onDistributerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const idCountry = e.target.value;
		setDistributerParam(prev => {
			return prev.includes(idCountry)
				? prev.filter(id => id !== idCountry)
				: [...prev, idCountry];
		});
	};

	const toggleTableSettings = () => {
		setOpenTableSettings(!openTableSettings);
	};

	const goBack = () => {
		navigate(-1);
	};

	const onDeleteProduct = async (product_id: number) => {
		try {
			await deleteProduct.mutateAsync(product_id);

			getProjectsProducts();
		} catch (error) {
			console.log(error);
		}
	};

	const getComments = async () => {
		try {
			await addComment.mutateAsync({
				text: commentRef!.current!.value
			});

			await getProjectsProducts();

			commentRef!.current!.value = '';
		} catch (error: any) {
			addAlertMessage(error, 'error');
		}
	};

	const onUpdateProject = async (e: ColorResult) => {
		try {
			await updateProject.mutateAsync({ color: e.hex.replace('#', '') });
			setColor(e.hex);
			setOpenPicker(false);
		} catch (error: any) {
			addAlertMessage(error, 'error');
		}
	};

	const getExcelFile = async () => {
		try {
			const id = location.pathname.split('/');
			const project_id = id.pop();

			const response = await axiosInstance.get(
				`/project/${project_id}/generate/excel`,
				{
					responseType: 'blob'
				}
			);

			const regex = /[a-zA-Zа-яА-Я0-9]/;

			const fileName = regex.test(projectInfo!.name)
				? projectInfo!.name
				: `Проект „${projectInfo!.name}"`;
			fileDownload(response.data, `${fileName}.xlsx`);
		} catch (error: any) {
			addAlertMessage(error, 'error');
		}
	};

	useEffect(() => {
		if (!countryParam || openSidebar) return;
		const filterData = {
			currency: 'RUB',
			quantity: quantityParam?.join(','),
			country: countryParam?.join(','),
			has_warehouse: hasWarehouse
		};
		setFilter(filterData);
	}, [quantityParam, countryParam, hasWarehouse, openSidebar]);

	const getProjectsProducts = async () => {
		if (!dataProj) return;

		try {
			//TODO убраны дочерние проекты
			const projectList = [
				...(dataProj.project_products || []),
				...(dataProj.subproject_products || [])
			];

			setProjectsProductsList(projectList);
			setProjectInfo(dataProj);
			if (dataProj.color) setColor('#' + dataProj.color);
		} catch (error) {
			console.log(error);
		}
	};

	useEffect(() => {
		getProjectsProducts();
	}, [dataProj]);

	const sumPrice = projectsProductsList?.reduce(
		(acc, v) => acc + +v.price * v.count,
		0
	);

	return (
		<>
			<div className='projectpage'>
				<div className='container'>
					<div className='projectpage-header'>
						<div className='projectpage-header-title'>
							<div
								style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}
							>
								<div
									className='projectpage-search-color'
									style={{ background: color || '#6C54BC' }}
								/>
								<h1>{projectInfo?.name || '⠀'}</h1>
							</div>
							<div className='projectpage-header-title-buttons'>
								<button className='excel-button' onClick={getExcelFile}>
									Скачать в EXL
									<svg
										xmlns='http://www.w3.org/2000/svg'
										width='16'
										height='16'
										viewBox='0 0 16 16'
										fill='none'
									>
										<g clipPath='url(#clip0_506_15753)'>
											<path
												d='M8 5.33301L8 10.6663M8 10.6663L10 8.66634M8 10.6663L6 8.66634'
												stroke='#333333'
												strokeLinecap='round'
												strokeLinejoin='round'
											/>
											<path
												d='M4.66927 2.22587C5.64985 1.65863 6.78831 1.33398 8.0026 1.33398C11.6845 1.33398 14.6693 4.31875 14.6693 8.00065C14.6693 11.6826 11.6845 14.6673 8.0026 14.6673C4.32071 14.6673 1.33594 11.6826 1.33594 8.00065C1.33594 6.78636 1.66059 5.6479 2.22782 4.66732'
												stroke='#333333'
												strokeLinecap='round'
											/>
										</g>
										<defs>
											<clipPath id='clip0_506_15753'>
												<rect width='16' height='16' fill='white' />
											</clipPath>
										</defs>
									</svg>
								</button>
								<button className='back-btn' onClick={goBack}>
									Назад
								</button>
							</div>
						</div>
					</div>
					<div className='projectpage-search-panel'>
						<div className='projectpage-search-panel-settings'>
							<button onClick={toggleTableSettings}>
								<SettingsSearchBarIcon />
							</button>
							<button onClick={toggleSidebar}>
								<SortIcon />
							</button>
						</div>
						<div className='projectpage-search-panel-palette' ref={ref}>
							<button
								className={openPicker ? 'active' : ''}
								onClick={togglePicker}
							>
								<SettingsPaletteIcon />
							</button>
							<TwitterPicker
								onChangeComplete={onUpdateProject}
								color={color}
								className={openPicker ? 'open' : ''}
							/>
						</div>
						{!!openComments && (
							<div
								onClick={() => setOpenComments(false)}
								className={'profile-overlay'}
							></div>
						)}
						<div
							onClick={() => setOpenComments(true)}
							className={`projectpage-search-panel-comment ${openComments ? 'active' : ''
								}`}
						>
							<form
								onSubmit={e => {
									e.preventDefault();
									if (!commentRef?.current?.value) return;
									getComments();
								}}
							>
								<input
									ref={commentRef}
									type='text'
									placeholder='Введите свой комментарий...'
								/>
								<button>
									{projectInfo?.comments &&
										projectInfo?.comments?.length > 0 &&
										!openComments && <div className='header-indicator'></div>}
									<CommentIcon color={openComments ? '#8A7DE7' : 'white'} />
								</button>
							</form>
							{/* {!true && <Loader isFixed />} */}
							<div className={`comments-field ${openComments ? 'active' : ''}`}>
								{projectInfo?.comments?.map(i => {
									return (
										<div className='comments-field-div'>
											<div className='comments-field-user'>
												<p>{i.user.last_name + ' ' + i.user.first_name}</p>
											</div>
											<p className='comments-field-text'>{i.text}</p>
										</div>
									);
								})}
								<br />
							</div>
						</div>
					</div>
					{isLoading && <Loader isFixed />}
					{projectsProductsList?.length && countries && currencies ? (
						<div className='projectpage-table'>
							<table>
								<thead>
									<tr>
										{fields && fields.includes('country_id') && (
											<th className='country-col'>Страна</th>
										)}
										<th className='article-col'>Артикул</th>
										{fields && fields.includes('name') && (
											<th className='name-col'>Название</th>
										)}
										{fields && fields.includes('prices') && (
											<th className='currency-col' style={{ width: '110px' }}>
												Цена ({currency})
											</th>
										)}
										{fields && fields.includes('stock_available') && (
											<th className='available-col'>Доступно</th>
										)}
										{fields && fields.includes('stock_quantity') && (
											<th className='instock-col'>На складе</th>
										)}
										{fields && fields.includes('transit_available') && (
											<th className='transit-col'>В транзите</th>
										)}
										{fields && fields.includes('transit_quantity') && (
											<th className='transit-col'>Доступно в транзите</th>
										)}
										{fields && fields.includes('supplier') && (
											<th className='manufacturer-col'>Поставщик</th>
										)}

										<th className='product-ammount-col'>Количество</th>
										<th className='product-summ-col'>Сумма ({currency})</th>

										<th className='trash-col'></th>
									</tr>
								</thead>
								<tbody>
									{projectsProductsList?.map(i => {
										const distributerHelp = distributerList.find(
											item => item.value === i?.supplier?.type
										)?.help;

										const sumPrice = getCurrencyCounty(i.count * +i.price);

										return (
											<tr key={i.id}>
												{fields && fields.includes('country_id') && (
													<td className='country-col' aria-label='Страна'>
														<div>
															<p>
																{/* @ts-ignore */}
																{countryCodeName[i.country_id]}
															</p>

															<img
																className={'country-col-flag'}
																src={
																	URL_SITE +
																	countries?.find(l => l.id === i.country_id)
																		?.flag
																}
																loading='lazy'
																alt='страна'
																height='32'
																width='36'
															/>
														</div>
													</td>
												)}

												<td className='article-col' aria-label='Артикул'>
													<TextToggle text={i.article || ''} lines={1} />
												</td>
												{fields && fields.includes('name') && (
													<td className='name-col' aria-label='Название'>
														<TextToggle text={i.name || ''} />
													</td>
												)}
												{fields && fields.includes('prices') && (
													<td className='currency-col' aria-label='Цена'>
														<p> {getCurrencyCounty(i.price)}</p>
													</td>
												)}
												{fields && fields.includes('stock_available') && (
													<td className='available-col' aria-label='Доступно'>
														<StarInfo text={i.stock_available} />
													</td>
												)}
												{fields && fields.includes('stock_quantity') && (
													<td className='instock-col' aria-label='На складе'>
														<StarInfo text={i.stock_quantity} />
													</td>
												)}
												{fields && fields.includes('transit_available') && (
													<td className='transit-col' aria-label='В транзите'>
														{/* @ts-ignore */}
														<StarInfo text={i.transit_available} />
													</td>
												)}
												{fields && fields.includes('transit_quantity') && (
													<td className='transit-col' aria-label='111'>
														<p>
															{i.transit_quantity ? i.transit_quantity : '*'}
														</p>
													</td>
												)}
												{fields && !!fields.includes('supplier') && (
													<td
														className='manufacturer-col'
														aria-label='Поставщик'
													>
														<div>
															<div
																style={{
																	position: 'relative',
																	width: '15px',
																	height: '15px',
																	flexShrink: 0
																}}
															>
																<PromptText text={`${distributerHelp}`}>
																	{getSupplerIcon(
																		i?.supplier?.type?.toLowerCase()
																	)}
																</PromptText>
															</div>

															<Link
																className='distributor-col'
																to={`/suppliers/${i.supplier.slug}/`}
															>
																{i.supplier.name}
															</Link>
														</div>
													</td>
												)}

												<td
													className='product-ammount-col name'
													aria-label='Количество'
												>
													<ProductsAmount
														data={i}
														id={Number(projectInfo?.id)}
													/>
												</td>
												<td
													className='product-ammount-col'
													aria-label={`Сумма ${currency}`}
												>
													{formatLongSum(sumPrice)}
												</td>
												<td className='trash-col' aria-label=''>
													<button onClick={() => onDeleteProduct(i.id)}>
														<TrashIcon />
													</button>
												</td>
											</tr>
										);
									})}
									<tr className='final-price'>
										{fields && fields.map((v, i) => {
											const isLastPrev = fields?.length - 1;

											return (
												<td className='country-col' aria-label='Страна'></td>
											);
										})}
										<td className='country-col' aria-label='Поставщик'>
											Итого:{' '}
										</td>
										<td className='country-col' aria-label='Поставщик'>
											<b>{getCurrencyCounty(sumPrice)}</b>
										</td>
									</tr>
								</tbody>
							</table>
						</div>
					) : (
						<div className={'projects-empty'}>
							<>В данном проекте у вас ещё нет товаров</>
						</div>
					)}

					{!!projectsProductsList &&
						!!countries &&
						!!currencies &&
						!!projectsProductsList?.length && (
							<div className='products-mob project-mob'>
								{projectsProductsList && projectsProductsList.map(i => {
									const distributerHelp = distributerList.find(
										item => item.value === i?.supplier?.type
									)?.help;

									const sumPrice = getCurrencyCounty(i.count * +i.price);

									return (
										<div className='products-mob-item' key={i.id}>
											{settingsParam && settingsParam.includes('country_id') && (
												<div className='products-mob-item__row'>
													<div className='products-mob-item__col-name'>
														Страна <br />
														Артикул
													</div>
													<div className='products-mob-item__col-value'>
														<img
															className='flag'
															src={
																URL_SITE +
																countries?.find(l => l.id == i.country_id)?.flag
															}
															loading='lazy'
															alt='country'
															height='24'
															width='34'
														/>
														<p className='code'>
															{/* @ts-ignore */}
															{countryCodeName[i.country_id]}
														</p>
														<p className='article'>{i.article}</p>
													</div>
												</div>
											)}
											<div className='products-mob-item__row'>
												<div className='products-mob-item__col-name'>
													Название
												</div>
												<div className='products-mob-item__col-value'>
													<p>{i.name}</p>
												</div>
											</div>
											{settingsParam && settingsParam.includes('stock_available') && (
												<div className='products-mob-item__row'>
													<div className='products-mob-item__col-name'>
														В наличии
													</div>
													<div
														className='products-mob-item__col-value'
														aria-label='Доступно'
													>
														<StarInfo text={i.stock_available} />
													</div>
												</div>
											)}

											{settingsParam && settingsParam.includes('transit_available') && (
												<div className='products-mob-item__row'>
													<div className='products-mob-item__col-name'>
														В транзите
													</div>
													<div
														className='products-mob-item__col-value'
														aria-label='В транзите'
													>
														{/* @ts-ignore */}
														<StarInfo text={i.transit_available} />
													</div>
												</div>
											)}
											{settingsParam && settingsParam.includes('supplier') && (
												<div className='products-mob-item__row'>
													<div className='products-mob-item__col-name'>
														Поставщик
													</div>
													<div
														className='products-mob-item__col-value'
														aria-label='Поставщик'
													>
														<div className='distributor'>
															<div
																style={{
																	position: 'relative',
																	width: '15px',
																	height: '15px'
																}}
															>
																<PromptText
																	align='right'
																	text={`${distributerHelp}
																	`}
																>
																	{getSupplerIcon(
																		i?.supplier?.type?.toLowerCase()
																	)}
																</PromptText>
															</div>
															<Link
																className='distributor-col'
																to={`/suppliers/${i.supplier.slug}/`}
															>
																{i.supplier.name}
															</Link>
														</div>
													</div>
												</div>
											)}
											{settingsParam && settingsParam.includes('prices') && (
												<div className='products-mob-item__row'>
													<div className='products-mob-item__col-name'>
														Цена {currency}
													</div>
													<div
														className='products-mob-item__col-value'
														aria-label='В транзите'
													>
														<p> {getCurrencyCounty(i.price)}</p>
													</div>
												</div>
											)}
											<div className='products-mob-item__row'>
												<div className='products-mob-item__col-name'>
													Сумма ({currency})
												</div>
												<div
													className='products-mob-item__col-value'
													aria-label='Сумма'
												>
													{formatLongSum(sumPrice)}
												</div>
											</div>

											<div className='products-mob-item__row'>
												<div className='products-mob-item__col-name'>
													Количество
												</div>
												<div
													className='products-mob-item__col-value'
													aria-label='Количество'
												>
													<ProductsAmount
														data={i}
														id={Number(projectInfo?.id)}
													/>
													<button
														className='trash'
														onClick={() => onDeleteProduct(i.id)}
													>
														<TrashIcon />
													</button>
												</div>
											</div>
										</div>
									);
								})}
							</div>
						)}

					<div className='projectpage-table-buttons'>
						<div className='all-price'>
							Итого:{' '}
							<b>
								{getCurrencyCounty(sumPrice)} {currency}
							</b>
						</div>

						<button onClick={toggleChoosePartner}>Подобрать агента</button>
					</div>
				</div>
			</div>
			<PickPartnerModal
				isOpen={openChoosePartner}
				data={dataProj}
				onClose={() => {
					setOpenChoosePartner(false);
				}}
			/>
			<TableSettings
				tableFields={tableFields}
				isOpen={openTableSettings}
				newSettingsParam={fields}
				onSettingsChange={onSettingsChange}
				toggleTableSettings={toggleTableSettings}
				onSubmit={() => {
					getProjectsProducts();
					setOpenTableSettings(false);
				}}
			/>
			<TableFilter
				countryParam={countryParam}
				distributerParam={distributerParam}
				distributerList={distributerList}
				hasWarehouse={hasWarehouse}
				onCountryChange={onCountryChange}
				onDistributerChange={onDistributerChange}
				onQuantityChange={onQuantityChange}
				onSubmit={() => {
					getProjectsProducts();
					setOpenSidebar(false);
				}}
				onWareHouseChange={onWareHouseChange}
				quantityParam={quantityParam}
				toggleSidebar={toggleSidebar}
				countries={regionGroup}
				isOpen={openSidebar}
				isProject={true}
			/>
			{!tariffName && !isPending && (
				<div className='profile-overlay fixed'>
					<div className='profile-overlay-content'>
						<p>
							Сейчас у вас нет подписки, для полного функционала, пожалуйста,
							приобретите подписку{' '}
							<SmartLink to='/account/tariffs'>"Тарифы и оплата"</SmartLink>
						</p>
					</div>
					x
				</div>
			)}
		</>
	);
};

export default ProjectPage;
