import { usePickPartners } from '../../api';
import { useGetLanguages } from '../../../utils/api';
import React, { FC, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router';
import { useAlertMessage } from '../../../../shared/hooks';
import { TAgent, TProject } from '../../../../shared/services/types';
import { Button } from '../../../../shared/ui/form/button';
import { Modal } from '../../../../shared/ui/modal';
import ContactPartner from '../contact-partners';
import { ProductPartnerModal } from '../product-partner-modal';
import { useGetRequestById, useSupplierDetail } from '../../../suppliers/api';

interface IProps {
	isOpen: boolean;
	onClose: () => void;
	data?: TProject.Data;
}

export const PickPartnerModal: FC<IProps> = ({ isOpen, onClose, data }) => {
	const [isOpenRequest, setIsOpenRequest] = useState(false);
	const { addAlertMessage } = useAlertMessage();
	const { data: languagesData } = useGetLanguages();
	const [isOpenProduct, setIsOpenProduct] = useState(false);

	const [partnerId, setPartnerId] = useState<number | null>(null);

	const allProject = data?.project_products;

	const { data: chosedPartners, isPending, error } = usePickPartners(data?.id);

	const handlePopupClose = () => {
		onClose();
		setIsOpenRequest(false);
	};

	type IList = TAgent.PickPartner & {
		key: string;
	};
	//@ts-ignore
	const list: IList[] = useMemo(() => {
		const res = Object.entries(chosedPartners || {});
		//@ts-ignore
		const final = res?.reduce((acc, item) => {
			const [key, value] = item;
			const resValue = value.map(v => ({ ...v, key }));
			return [...acc, ...resValue];
		}, []);
		return final;
	}, [chosedPartners]);

	const productPartner = useMemo(() => {
		const productIds = list.find(v => v.id === partnerId)?.product_ids;

		const result = allProject?.filter(v => productIds?.includes(v.id));
		return result;
	}, [partnerId, allProject]);

	const sendRequestPartner = () => {
		setIsOpenRequest(true);
	};

	useEffect(() => {
		if (error) addAlertMessage(error, 'error');
	}, [chosedPartners]);

	const title = isPending
		? 'KIRA ищет агентов....'
		: !isPending && chosedPartners
			? `KIRA нашел агентов которые вам подходят`
			: `KIRA не нашел агентов подходящих вам`;

	return (
		<>
			<Modal
				isOpen={isOpen}
				onClose={handlePopupClose}
				title={title}
				maxWidth={850}
				onCloseClickDocument={isOpenRequest || isOpenProduct}
			>
				<div className='choosepartner-popup-body'>
					{chosedPartners && (
						<table>
							<thead>
								<tr>
									<th className='width-adapt-min'>Поставщики</th>
									<th className='width-adapt'>Макс. наценка</th>
									<th className='width-adapt'>Кол-во товаров</th>
									{/* TODO Временно убрано  */}
									{/* <th className='width-adapt'>Документы</th> */}
									<th className='width-adapt'>Ведет переписку</th>
								</tr>
							</thead>
							<tbody>
								{/* @ts-ignore */}
								{list.map((i, index) => {
									const key = i.key;

									return (
										<React.Fragment key={index}>
											<tr className='first-row'>
												<td
													aria-label='Поставщики'
													className='manufacturer width-adapt-min'
												>
													<div>
														{key === 'HIGH' ? (
															<p style={{ background: '#20BF55' }}>
																Полное совпадение
															</p>
														) : (
															<></>
														)}
														{key === 'MEDIUM' ? (
															<p style={{ background: '#FAA916' }}>
																Частичное совпадение
															</p>
														) : (
															<></>
														)}
														{key === 'LOW' ? (
															<p style={{ background: '#6E6E6F' }}>
																Минимальное совпадение
															</p>
														) : (
															<></>
														)}
														<p className='company-info-mobile active'>
															{i.name}
														</p>
														<p className='company-info-mobile active'>
															{' Тел.' + i.phone_number}
														</p>
														<p className='company-info-mobile active'>
															{' Email.' + i.email}
														</p>
														<p className='company-info-mobile active'>
															{' Сайт.' + i.site_url}
														</p>
													</div>
												</td>
												<td
													aria-label='Макс.наценка'
													className='surcharge width-adapt'
												>
													<p>{Number(i.surcharge).toFixed(0)}%</p>
												</td>
												<td
													aria-label='Кол-во товаров'
													className='delivery width-adapt'
													onClick={() => {
														setIsOpenProduct(true);
														setPartnerId(i.id);
													}}
													style={{ cursor: 'pointer' }}
												>
													<p>
														{i?.product_count || 0}/{allProject?.length}
													</p>
												</td>

												<td
													aria-label='Ведет переписку'
													className='speak_languages width-adapt'
												>
													<p>
														{languagesData
															?.filter(item => {
																return i?.correspond_languages?.includes(
																	item.id
																);
															})
															.map(i => i.name)
															.join(', ')}
													</p>
												</td>
											</tr>
											<tr className='second-row'>
												<td colSpan={2}>
													<p className='company-info-desktop'>{i.name} </p>
													<p className='company-info-desktop'>
														Email:{' '}
														<Link to={`mailto:${i.email}`}>{i.email}</Link>
													</p>
													<p className='company-info-desktop'>
														Тел.{' '}
														<Link to={`tel:${i.phone_number}`}>
															{i.phone_number}
														</Link>
													</p>
													<p className='company-info-desktop'>
														Сайт: <Link to={i.site_url}>{i.site_url}</Link>
													</p>
												</td>
												<td colSpan={2}>
													<div>
														{/* <Button
															mode='outline'
															onClick={() => openPartners(i.id)}
														>
															Посмотреть профиль
														</Button> */}
														<ButtonShowAgent id={i.id} />
														<Button
															mode='outline'
															onClick={() => {
																sendRequestPartner();
																setPartnerId(i.id);
															}}
														>
															Отправить запрос
														</Button>
													</div>
												</td>
											</tr>
											<br />
										</React.Fragment>
									);
								})}
							</tbody>
						</table>
					)}
				</div>
			</Modal>

			<ProductPartnerModal
				isOpen={isOpenProduct}
				productList={productPartner || []}
				onClose={() => {
					setIsOpenProduct(false);
				}}
			/>

			<ContactPartner
				isOpen={isOpenRequest}
				onClose={() => {
					setIsOpenRequest(false);
					setPartnerId(null);
				}}
				partnerId={partnerId!}
				dataProject={data}
			/>
		</>
	);
};


const ButtonShowAgent = ({id}:{id: number}) => {
	const { data } = useSupplierDetail(id);

	const navigateToPartner = (id: string) => {
		const path = `/suppliers/${id}`;
		window.open(path, '_blank');
	};
	return (
		<Button
			mode='outline'
			onClick={() => navigateToPartner(data?.slug as string)}
		>
			Посмотреть профиль
		</Button>
	)
}