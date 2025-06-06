import clsx from 'clsx';
import BannerSupport from '../../../entities/banner-support';
import { useGetBossCompany } from '../../../features/company/api';
import { useGetTariffs } from '../../../features/tariff/api/useGetTariffs';
import { useTariffsActions } from '../../../features/tariff/api/useTariffsActions';
import { ConfirmModalTariff } from '../../../features/tariff/ui/confirm-modal';
import { FC, useEffect, useState } from 'react';
import { useRoleUser, useValueCurrency } from '../../../shared/hooks';
import { TSubscription } from '../../../shared/services/types/subscription.types';
import { calculateOriginalPrice } from '../../../shared/utils';
import './ProfileTariffs.scss';
import { TariffItem } from './slices';

export const tariffList = [
	{
		name: `1 месяц`,
		value: 1
	},
	{
		name: `3 месяца`,
		discount: 10,
		value: 3
	},
	{
		name: `6 месяцев`,
		discount: 20,
		value: 6
	},
	{
		name: `1 год`,
		discount: 30,
		value: 12
	}
];

interface IProps {
	isMainPage?: boolean; 
}

const ProfileTariffs:FC<IProps> = ({isMainPage}) => {
	const { data } = useGetTariffs();
	const { bossData } = useGetBossCompany();

	const { isOwnerCompany } = useRoleUser();

	const { getCurrencyCounty, currency } = useValueCurrency(false, 0);

	const [activeTab, setActiveTab] = useState<1 | 3 | 6 | 12>(12);
	const [isOpen, setIsOpen] = useState(false);
	const [currentData, setCurrentData] =
		useState<TSubscription.DataTariff | null>(null);

	const { updateTariff, requestTariff } = useTariffsActions();
	const [tariffData, setTariffData] = useState<{
		main: TSubscription.DataTariff[];
		second: TSubscription.DataTariff[];
	}>({
		main: [],
		second: []
	});

	const onUpdateTariff = async (data: any) => {
		setCurrentData(data);
		setIsOpen(true);
	};

	useEffect(() => {
		if (data) {
			setTariffData({
				main: data?.tariffs?.slice(0, 4),
				second: data?.tariffs?.slice(4)
			});
		}
	}, [data]);

	const selectedTariffTag = tariffList.find(v => v.value === activeTab);

	return (
		<>
			<div className='tariffs-container'>
				<div className='tariffs'>
					<div className='tariffs__title'>
						<h2>Подберите подходящий тариф</h2>

						{/* 		<p className='sales-description'>
							-50% на все тарифы до конца февраля
						</p> */}
					</div>
					<div className='tariffs__periods'>
						{tariffList.map(item => (
							<div
								key={item.value}
								className={clsx(
									'tariffs-period',
									activeTab === item.value && 'active'
								)}
								//@ts-ignore
								onClick={() => setActiveTab(item.value)}
							>
								<span className='circle'></span>
								<p>{item.name}</p>
								{item.discount && (
									<span className='discount'>-{item.discount}%</span>
								)}
							</div>
						))}
					</div>
					<div className='tariffs__list'>
						{tariffData.main?.map(item => {
							const price = activeTab
								? getCurrencyCounty(
										item.sales_prices[activeTab]?.one,
										false,
										false,
										true
								  )
								: getCurrencyCounty(item.price, false, false, true);

							//@ts-ignore
							const numberPrice = price?.split(' ')[0];

							const currentPrice = numberPrice?.replace(' ', '');

							const priceFull = activeTab
								? getCurrencyCounty(
										item.sales_prices[activeTab]?.full,
										false,
										false,
										true
								  )
								: getCurrencyCounty(item.price, false, false, true);

							//@ts-ignore
							const numberPriceFull = priceFull?.split(' ')[0];

							const currentPriceFull = numberPriceFull?.replace(' ', '');

							const sale = item.sale;

							return (
								<TariffItem
									key={item.id}
									activeTab={activeTab}
									currency={currency}
									data={item}
									sale={sale}
									salePrice={calculateOriginalPrice(Number(currentPrice), sale)}
									price={price}
									priceFull={priceFull}
									selectedTariffTag={selectedTariffTag?.name}
									isDisabled={updateTariff.isPending || requestTariff.isPending}
									onClick={() => {
										onUpdateTariff(item);
									}}
									isMainPage={isMainPage || false}
								/>
							);
						})}
					</div>
				</div>

				<div className='tariffs tariffs-other'>
					<div className='tariffs__title'>
						<h2>Не планируете искать товары?</h2>
						<p>
							Разместить прайс-лист или стать агентом, функция поиска <br />{' '}
							поставщиков и агентов будет не доступна.
						</p>
					</div>
					<div className='tariffs__list'>
						{tariffData.second.map(item => {
							const price = activeTab
								? getCurrencyCounty(
										item.sales_prices[activeTab]?.one,
										false,
										false,
										true
								  )
								: getCurrencyCounty(item.price, false, false, true);

							//@ts-ignore
							const numberPrice = price?.split(' ')[0];

							const currentPrice = numberPrice?.replace(' ', '');
							const priceFull = activeTab
								? getCurrencyCounty(
										item.sales_prices[activeTab]?.full,
										false,
										false,
										true
								  )
								: getCurrencyCounty(item.price, false, false, true);

							const sale = item.sale;

							return (
								<TariffItem
									key={item.id}
									activeTab={activeTab}
									currency={currency}
									data={item}
									sale={sale}
									salePrice={calculateOriginalPrice(Number(currentPrice), sale)}
									price={price}
									priceFull={priceFull}
									selectedTariffTag={selectedTariffTag?.name}
									isDisabled={updateTariff.isPending || requestTariff.isPending}
									onClick={() => {
										onUpdateTariff(item);
									}}
									isMainPage={isMainPage || false}
								/>
							);
						})}
					</div>
				</div>
			</div>
			<ConfirmModalTariff
				bossData={bossData}
				isOwnerCompany={isOwnerCompany}
				type={data?.type}
				months={activeTab}
				data={currentData!}
				isOpen={isOpen}
				onClose={() => setIsOpen(false)}
			/>

			<BannerSupport />
		</>
	);
};

export default ProfileTariffs;
