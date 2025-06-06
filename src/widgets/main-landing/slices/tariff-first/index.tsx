import clsx from 'clsx';
import { useGetTariffs } from '../../../../features/tariff/api';
import { FC, useMemo, useState } from 'react';
import { useNavigate } from 'react-router';
import { useValueCurrency } from '../../../../shared/hooks';
import { Button } from '../../../../shared/ui/form/button';
import { calculateOriginalPrice } from '../../../../shared/utils';
import { tariffList } from '../../../user-profile/tarrifs';
import { TariffItem } from '../../../user-profile/tarrifs/slices';
import styles from '../../main.module.scss';
import tariffStyles from './tariff.module.scss';

interface IProps {
	isMainPage?: boolean;
}

export const TariffFirst: FC<IProps> = ({isMainPage}) => {
	const { data } = useGetTariffs();

	const navigate = useNavigate();
	const [activeTab, setActiveTab] = useState<1 | 3 | 6 | 12>(12);
	const { getCurrencyCounty, currency } = useValueCurrency(false, 0);
	const selectedTariffTag = tariffList.find(v => v.value === activeTab);

	const tariffData = useMemo(() => {
		const newData = [...(data?.tariffs || [])];
		return newData.splice(0, 4);
	}, [data]);

	const tariffDataSecond = useMemo(() => {
		const newData = [...(data?.tariffs || [])];

		return newData.splice(4);
	}, [data]);

	const onClickTariff = () => {
		navigate('/account/tariffs');
	};

	return (
		<>
			<section className={clsx('container', styles.section)}>
				<div className={styles.rowTitle}>
					<h3 className={styles.title}>Подберите подходящий тариф</h3>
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
				<div className={clsx(styles.tariffFirst, tariffStyles.tariffWrapper)}>
					<div className='tariffs__list'>
						{tariffData?.map(item => {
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

							const currentPrice = numberPrice?.replace(' ', '');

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
									onClick={() => {
										onClickTariff();
									}}
									isMainPage={isMainPage || false}
								/>
							);
						})}
					</div>
				</div>
			</section>

			<section className={clsx('container', styles.section)}>
				<div className='tariffs__title'>
					<h2>Не планируете искать товары?</h2>
					<p>
						Разместить прайс-лист или стать агентом, функция поиска <br />{' '}
						поставщиков и агентов будет не доступна.
					</p>
				</div>
				<div className={clsx(styles.tariffFirst, tariffStyles.tariffWrapper)}>
					<div className={clsx('tariffs__list', styles.tariffList)}>
						{tariffDataSecond?.map(item => {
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

							const currentPrice = numberPrice?.replace(' ', '');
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
									onClick={onClickTariff}
									isMainPage={isMainPage || false}
								/>
							);
						})}
						<div className={styles.cardTariff}>
							<div className={styles.cardTitle}>
								Оцените возможности KIRA<span> без ограничений!</span>
							</div>
							<div className={styles.cardDescription}>
								<p>
									Подключите пробный тариф и <span>получите доступ</span> к
									поставщикам, аналитике и сервисам платформы.
								</p>
								<br />
								<p>
									Оптимизируйте закупки и{' '}
									<span>принимайте выгодные решения уже сегодня!</span>
								</p>
							</div>

							<div className={clsx(styles.actions, 'tariff__footer')}>
								<Button onClick={onClickTariff}>Начать сейчас</Button>
								<div className={styles.info}>
									<span>28 дней</span> на пробный период
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
		</>
	);
};
