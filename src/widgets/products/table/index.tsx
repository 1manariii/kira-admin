import { getSupplerIcon } from '../../../assets/SupplersIcons';
import clsx from 'clsx';

import { ProductToProjectPopup } from '../../../features/product/ui';
import { FC, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { URL_SITE } from '../../../shared/constants/constants';
import { useValueCurrency } from '../../../shared/hooks';
import { TProduct, TSubscription, TUtils } from '../../../shared/services/types';
import { BitDot } from '../../../shared/ui';
import { TextToggle } from '../../../shared/ui/collapsible';
import { PromptText } from '../../../shared/ui/prompt-text';
import { getFormattedDate } from '../../../shared/utils';
import { distributerList } from '..';
import { ProductsPhoto } from '../../../shared/assets/svg/common';
import { StarInfo } from './slices';
import { TableMobile } from './TableMobile';
import { useSettingTableStore } from '../../../app/store';

interface IProps {
	settingsParam?: string[];
	productsList?: TProduct.Data[];
	sortTable: Record<string, 'asc' | 'desc'>;
	onSortTableProducts: (name: string) => void;
	currentCurrency: any;
	tariff: string;
	authState: boolean;
	countries: TUtils.DataCountry[];
	countryList?: TUtils.DataCountry[];
	countryParam: string[];
	distributerParam: string[];
	data?: TSubscription.TariffUser;
	onSubmit: () => void;
	distributerList: any[];
	isEmptySearch?: boolean;
	onCountryChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
	onDistributorChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const tariffsBlur = [undefined, 5, 7];

export const TableProducts: FC<IProps> = ({
	settingsParam,
	productsList,
	onSortTableProducts,
	currentCurrency,
	authState,
	tariff,
	countries,
	data,
	sortTable,
	countryList,
	countryParam,
	onCountryChange,
	onDistributorChange,
	onSubmit,
	distributerParam,
	isEmptySearch
}) => {
	const { getCurrencyCounty } = useValueCurrency(false, 0);

	const currentPriceValue = (prices: any[], unrounded?: boolean) => {
		const label = currentCurrency?.label;
		return currentCurrency
			? getCurrencyCounty(
				prices?.[label === 'RUB' ? 2 : 0]?.price,
				unrounded
			) || 'Уточняйте'
			: Number(prices?.[2]?.price);
	};
	const openProductImage = (event: React.MouseEvent<HTMLAnchorElement>, i: TProduct.Data) => {
		event.preventDefault();
		if (typeof window === 'undefined') return
		window.open(
			i.photo_url,
			'photo_window',
			'width=600,height=600,resizable=no,scrollbars=no'
		);
	}

	const onClickSubmit = () => {

	}
	if (!isEmptySearch) return null;
	return (
		<>
			<div className='product-table'>
				<table>
					<thead>
						<tr>
							{settingsParam && settingsParam?.includes('country_id') && (
								<th className='country-col'>
									<div className={'flex'}>Страна</div>
								</th>
							)}

							{settingsParam && settingsParam?.includes('article') && (
								<th className='article-col'>Артикул</th>
							)}

							{settingsParam && settingsParam?.includes('brand') && (
								<th className='article-col td-wrapper-brand'>Бренд</th>
							)}

							{settingsParam && settingsParam?.includes('image') && (
								<th className='article-col' style={{ textAlign: 'center' }}>Фотография</th>
							)}

							{settingsParam && settingsParam?.includes('name') && (
								<th className={clsx('article-col', 'article-col-name')}>
									Название
								</th>
							)}
							{settingsParam && settingsParam?.includes('prices') && (
								<th className={clsx('currency-col ')}>
									<div className={'flex'}>
										{productsList?.[0]?.supplier?.prices?.[0]?.currency_id ||
											'USD'}
									</div>
								</th>
							)}

							{settingsParam && settingsParam?.includes('prices') &&
								currentCurrency?.label !== 'USD' && (
									<th className={clsx('currency-col ')}>
										<div className={'flex'}>
											{currentCurrency?.label ||
												productsList?.[0]?.supplier?.prices?.[2]?.currency_id ||
												'RUB'}
										</div>
									</th>
								)}
							{settingsParam && settingsParam?.includes('stock_available') && (
								<th
									className={clsx(
										'available-col ',
										sortTable['stock_available']
									)}
								>
									<div className={'flex'}>Доступно</div>
								</th>
							)}
							{settingsParam && settingsParam?.includes('stock_quantity') && (
								<th className={clsx('transit-col ')}>
									<div className={'flex'}>На складе</div>
								</th>
							)}

							{settingsParam && settingsParam?.includes('transit_available') && (
								<th className={clsx('transit-col ')}>
									<div className={'flex'}>Транзит</div>
								</th>
							)}

							{settingsParam && settingsParam?.includes('supplier') && (
								<th
									className={
										authState && tariff !== 'Бесплатный'
											? 'manufacturer-col'
											: 'manufacturer-col not-authorized'
									}
								>
									<div className={'flex'}>Поставщик</div>
								</th>
							)}
							{authState && <th className='tolist-col'>В список</th>}
						</tr>
					</thead>
					<tbody>
						{productsList?.map(i => {
							return (
								<tr key={i.id}>
									{settingsParam && settingsParam?.includes('country_id') && (
										<td className='country-col' aria-label='Страна'>
											<div className={'country-col--wrap'}>
												{/* <p>{i.country_id}</p> */}
												<img
													src={
														URL_SITE +
														countries?.find(l => i.country_id === l.id)?.flag
													}
													loading='lazy'
													alt='country'
													height='24'
													width='34'
												/>
											</div>
										</td>
									)}
									{settingsParam && settingsParam?.includes('article') && (
										<td className='article-col' aria-label='Артикул'>
											<TextToggle text={i.article || ''} lines={1} />
										</td>
									)}
									{settingsParam && settingsParam?.includes('brand') && (
										<td className='article-col' aria-label='Бренд'>
											<TextToggle text={i.manufacturer || ''} lines={1} />
										</td>
									)}
									{settingsParam && settingsParam?.includes('image') && (
										<td className='article-col product-wrapper-image' aria-label='Фотография'>
											{i.photo_url ? (
												<a
													href={i.photo_url}
													onClick={(event) => openProductImage(event, i)}
													rel='noopener noreferrer'
												>
													<img
														src={i.photo_url}
														alt='Фото товара'
														width='40'
														height='40'
														style={{ cursor: 'pointer', objectFit: 'contain' }}
													/>
												</a>
											) : (
												<ProductsPhoto />
											)}
										</td>
									)}

									{settingsParam && settingsParam?.includes('name') && (
										<td className='name-col' aria-label='Название'>
											<TextToggle text={i.name} lines={1} />
										</td>
									)}
									{settingsParam && settingsParam?.includes('prices') && (
										<td
											className='currency-col'
											aria-label={
												productsList[0].supplier?.prices?.[0].currency_id
											}
										>

											<BitDot
												text={
													getCurrencyCounty(
														Number(i.supplier?.prices?.[0]?.price).toFixed(2),
														true,
														true
													) || 'Уточняйте'
												}
											/>
										</td>
									)}

									{settingsParam && settingsParam?.includes('prices') &&
										currentCurrency?.label !== 'USD' && (
											<td className='currency-col'>
												<BitDot
													text={
														getCurrencyCounty(
															Number(i.supplier?.prices?.[2]?.price).toFixed(2),
															true,
															true
														) || 'Уточняйте'
													}
												/>
											</td>
										)}
									{settingsParam && settingsParam?.includes('stock_available') && (
										<td
											className={clsx(
												// 'available-col',
												'available-col'
												// i.stock_available.includes('*') && 'large-size'
											)}
											aria-label='Доступно'
										>
											<StarInfo text={i.stock_available} />
										</td>
									)}
									{settingsParam && settingsParam?.includes('stock_quantity') && (
										<td
											className={clsx(
												// 'instock-col',
												'available-col'

												// i.stock_quantity.includes('*') && 'large-size'
											)}
											aria-label='На складе'
										>
											<StarInfo text={i.stock_quantity} />
										</td>
									)}

									{settingsParam && settingsParam?.includes('transit_available') && (
										<td className='transit-col' aria-label='Транзит'>
											<p>{i.transit_available}</p>
										</td>
									)}

									{settingsParam && settingsParam?.includes('supplier') && (
										<td
											className={clsx(
												'manufacturer-col',
												!(authState && tariff !== 'Бесплатный') &&
												'not-authorized'
											)}
											aria-label='Поставщик'
										>
											{!authState || tariff === 'Бесплатный' ? (
												<div className='blur '>
													{getSupplerIcon(i?.supplier?.type?.toLowerCase())}
													{i?.supplier?.name}
													{authState && tariff === 'Бесплатный' ? (
														<Link
															className='btn-register radius-zero'
															to={'/account/tariffs/'}
														>
															Приобретите подписку
														</Link>
													) : (
														<Link className='btn-register' to={'/register/'}>
															Зарегистрируйтесь <br />
															для просмотра поставщиков
														</Link>
													)}
												</div>
											) : (
												<div className='manufacturer-col-wrap'>
													<PromptText
														align='left'
														text={`${distributerList.find(
															item => item.value === i?.supplier?.type
														)?.help
															}`}
													>
														<div
															style={{
																position: 'relative',
																width: '15px',
																height: '15px'
															}}
														>
															{getSupplerIcon(i?.supplier?.type?.toLowerCase())}
														</div>
														<Link
															key={i?.supplier?.slug}
															className='distributor-col'
															to={`/suppliers/${i?.supplier?.slug}/`}
														>
															{i?.supplier?.name}
														</Link>
													</PromptText>
													<PromptText
														text={`Дата последнего обновления прайс-листа`}
													>
														<div className={'distributor-update'}>
															({getFormattedDate(i.last_update, 'dd.MM.yyyy')})
														</div>
													</PromptText>
												</div>
											)}
										</td>
									)}
									{authState && (
										<ProductToProjectPopup
											dataProduct={i}
											isBlur={tariffsBlur.includes(data?.tariff?.id)}
										/>
									)}
								</tr>
							);
						})}
					</tbody>
				</table>
			</div>

			<TableMobile
				data={data}
				authState={authState}
				countries={countries}
				currentPriceValue={currentPriceValue}
				productsList={productsList || []}
				tariff={tariff}
				settingsParam={settingsParam}
			/>
		</>
	);
};
