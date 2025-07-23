import clsx from 'clsx';
import { useGetCountries } from '../../../utils/api';
import { FC } from 'react';
import { URL_SITE } from '../../../../shared/constants/constants';
import { useValueCurrency } from '../../../../shared/hooks';
import { TProject } from '../../../../shared/services/types';
import { TextToggle } from '../../../../shared/ui/collapsible';
import { Modal } from '../../../../shared/ui/modal';
import styles from './product.module.scss';

interface IProps {
	isOpen: boolean;
	onClose: () => void;
	productList: TProject.ProjectProduct[];
}

export const ProductPartnerModal: FC<IProps> = ({
	isOpen,
	onClose,
	productList
}) => {
	const { getCurrencyCounty, currency } = useValueCurrency();
	const { data: countries } = useGetCountries();

	const handlePopupClose = () => {
		onClose();
	};

	const title = 'Товары соответствующие агенту';

	return (
		<>
			<Modal
				isOpen={isOpen}
				onClose={handlePopupClose}
				title={title}
				maxWidth={850}
			>
				<div className={clsx(styles.wrapper)}>
					<table>
						<thead>
							<tr>
								<th className='country-col'>Страна</th>
								<th className='article-col'>Артикул</th>
								<th className='name-col'>Название</th>
								<th className='currency-col' style={{ width: '120px' }}>
									Цена ({currency})
								</th>
							</tr>
						</thead>
						<tbody>
							{productList?.map(i => {
								return (
									<tr key={i.id}>
										<td className='country-col' aria-label='Страна'>
											<div>
												<img
													className={'country-col-flag'}
													src={
														URL_SITE +
														countries?.find(l => l.id === i.country_id)?.flag
													}
													loading='lazy'
													alt='страна'
													height='32'
													width='36'
												/>
											</div>
										</td>

										<td className='article-col' aria-label='Артикул'>
											<TextToggle text={i.article || ''} lines={1} />
										</td>
										<td className='name-col' aria-label='Название'>
											<TextToggle text={i.name || ''} />
										</td>
										<td className='currency-col' aria-label='Цена'>
											<p> {getCurrencyCounty(Number(i.price).toFixed(1))}</p>
										</td>
									</tr>
								);
							})}
						</tbody>
					</table>

					<div className='products-mob project-mob'>
						{productList.map(i => {
							const sumPrice = getCurrencyCounty(i.count * +i.price);

							return (
								<div className='products-mob-item' key={i.id}>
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

											<p className='article'>{i.article}</p>
										</div>
									</div>
									<div className='products-mob-item__row'>
										<div className='products-mob-item__col-name'>Название</div>
										<div className='products-mob-item__col-value'>
											<p>{i.name}</p>
										</div>
									</div>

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
								</div>
							);
						})}
					</div>
					{/* {productList && (
						<table>
							<thead>
								<tr>
									<th className='width-adapt-min'>Страна</th>
									<th className='width-adapt'>Артикул</th>
									<th className='width-adapt'>Название</th>
									<th className='width-adapt price'>Цена</th>
								</tr>
							</thead>
							<tbody>
								{productList.map((i, index) => {
									return (
										<React.Fragment key={index}>
											<tr className='first-row'>
												<td className='country-col' aria-label='Страна'>
													<div>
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
												<td
													aria-label='Поставщики'
													className='manufacturer width-adapt-min'
												>
													{i.article}
												</td>
												<td
													aria-label='Макс.наценка'
													className='surcharge width-adapt'
												>
													<TextToggle text={i.name || ''} />
												</td>
												<td
													aria-label='Кол-во товаров'
													className='delivery width-adapt'
												>
													<p>
														{' '}
														{getCurrencyCounty(i.price)} {currency}
													</p>
												</td>
											</tr>
										</React.Fragment>
									);
								})}
							</tbody>
						</table>
					)} */}
				</div>
			</Modal>
		</>
	);
};
