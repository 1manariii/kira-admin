import clsx from 'clsx';
import { FC, useEffect, useState } from 'react';
import { Link } from 'react-router';
import { TCompany, TSubscription } from '../../../../shared/services/types';
import { TariffHelp } from '../TariffHelp';
import { tokenParse } from '../../../../shared/utils';
import { useUsersCompany } from '../../../../features/company/api';

interface IProps {
	data: TSubscription.DataTariff;
	activeTab: number;
	sale: number;
	salePrice: number;
	isDisabled?: boolean;
	onClick?: () => void;
	price?: string | number;
	priceFull?: string | number;
	currency: string;
	selectedTariffTag?: string;
	isMainPage: boolean;
}

export const TariffItem: FC<IProps> = ({
	data,
	activeTab,
	sale,
	isDisabled,
	onClick,
	price,
	currency,
	priceFull,
	selectedTariffTag,
	salePrice,
	isMainPage
}) => {
	const { is_boss } = tokenParse();
	const { companyUsersData, error, isFetching } = useUsersCompany();
	const showTooltip = !isMainPage && !is_boss;
	const [boss, setBoss] = useState({} as TCompany.EmployeesCompany)
	useEffect(() => {
		const bossData = companyUsersData?.find(item => item.is_boss) as TCompany.EmployeesCompany;
		setBoss(bossData)
	}, [companyUsersData])
	return (
		<div className='tariff'>
			<div className='tariff__header'>
				{!!sale && <div className={'tariff-sale'}>Скидка {sale} %</div>}

				<div className='tariff__name'>{data.name}</div>
				{price === "0" ? (
					<div className='tariff__price'>
							<span className='price'>
						<strong>Бесплатно</strong>
						</span>
					</div>
				) : (
					<>
						<div className='tariff__price'>
							<span className='price'>
								{!!sale && <div className='prev_price'>{salePrice}</div>}
								<span>
									<strong>{price}</strong> <>{currency}</>
								</span>
							</span>
							<span className='period'> / мес</span>
						</div>
						{activeTab !== 1 && (
							<div className='full-price'>
								<span className='price'>
									<div className='prev_price'>
										({priceFull}
										<> {currency}</>
									</div>
								</span>
								<span className='period'>/ {selectedTariffTag})</span>
							</div>
						)}
					</>
				)}

			</div >
			<div className='tariff__options'>
				<ul>
					{data?.features?.map((value: TSubscription.FeatureData) => {
						return (
							<li key={value.name} className={clsx(!!value.name && 'active')}>
								<span>{value.name}</span>
								{value.description && <TariffHelp value={value.description} />}
							</li>
						);
					})}
					{isMainPage && data?.unavailable_features?.map((value: TSubscription.FeatureData) => {
						return (
							<li key={value.name} className={clsx(!!value.name && 'not-active')}>
								<span>{value.name}</span>
								{value.description && <TariffHelp value={value.description} />}
							</li>
						)
					})}
				</ul>
			</div>
			<div className='tariff__footer'>
				<div className='tariff__btn'>
					{isMainPage ? (
						<button
							disabled={isDisabled}
							onClick={() => {
								onClick?.();
							}}
						>
							Подключить
						</button>
					) : (
						<div className={showTooltip ? 'tooltip-container' : ''} style={{ width: '100%' }}>
							<button
								disabled={isDisabled}
								style={{
									width: '100%',
									opacity: is_boss ? '1' : '0.3'
								}}
								onClick={() => {
									if (is_boss) {
										onClick?.();
									}
								}}
							>
								Подключить
							</button>
							{showTooltip && (
								<div className="tooltip">
									Тариф может изменить только владелец тарифа. <br />
									Свяжитесь с {boss && boss.first_name} {boss && boss.last_name} {boss && boss.email}
								</div>
							)}

						</div>
					)}
				</div>
				<div className='tariff__more'>
					{/* <Link to='/account/chat/'> */}
					<Link to='#'>
						Узнать подробнее
						<i>
							<svg
								width='13'
								height='13'
								viewBox='0 0 13 13'
								fill='none'
								xmlns='http://www.w3.org/2000/svg'
							>
								<g clipPath='url(#clip0_1203_46397)'>
									<path
										d='M1.35449 3.9335C1.13358 3.9335 0.954492 4.11258 0.954492 4.3335C0.954492 4.55441 1.13358 4.7335 1.35449 4.7335V3.9335ZM11.917 3.9335H1.35449V4.7335H11.917V3.9335Z'
										fill='#222222'
									/>
									<path
										d='M5.68783 1.354L3.79199 4.33317'
										stroke='#222222'
										strokeWidth='0.8'
										strokeLinecap='round'
									/>
									<path
										d='M9.20833 1.35425L7.3125 4.33342'
										stroke='#222222'
										strokeWidth='0.8'
										strokeLinecap='round'
									/>
									<path
										d='M8.12533 7.854C8.12533 7.51093 7.76674 7.27956 7.04956 6.81683C6.32258 6.34777 5.95909 6.11324 5.68804 6.28544C5.41699 6.45764 5.41699 6.92309 5.41699 7.854C5.41699 8.78491 5.41699 9.25037 5.68804 9.42257C5.95909 9.59477 6.32258 9.36024 7.04956 8.89118C7.76673 8.42844 8.12533 8.19707 8.12533 7.854Z'
										stroke='#222222'
										strokeWidth='0.8'
										strokeLinecap='round'
									/>
									<path
										d='M11.9163 6.50016C11.9163 9.0536 11.9163 10.3303 11.1231 11.1236C10.3298 11.9168 9.05312 11.9168 6.49967 11.9168C3.94623 11.9168 2.66951 11.9168 1.87626 11.1236C1.08301 10.3303 1.08301 9.0536 1.08301 6.50016C1.08301 3.94672 1.08301 2.67 1.87626 1.87675C2.66951 1.0835 3.94623 1.0835 6.49967 1.0835C9.05312 1.0835 10.3298 1.0835 11.1231 1.87675C11.6505 2.40419 11.8273 3.14538 11.8865 4.3335'
										stroke='#222222'
										strokeWidth='0.8'
										strokeLinecap='round'
									/>
								</g>
								<defs>
									<clipPath id='clip0_1203_46397'>
										<rect width='13' height='13' fill='white' />
									</clipPath>
								</defs>
							</svg>
						</i>
					</Link>
				</div>
			</div>
		</div >
	);
};