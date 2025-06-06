import { useGetStatProduct } from '../../api';
import { FC, memo } from 'react';
import { formatNumberWithSpaces } from '../../../../shared/hooks/formatNumberWithSpaces';
import styles from './stats.module.scss';

interface IProps {
	[x: string]: any;
}

export const StatsProduct: FC<IProps> = memo(() => {
	const { data } = useGetStatProduct();

	const statsProductList = [
		{
			label: 'Страны',
			value: data?.countries
		},
		{
			label: 'Города',
			value: data?.cities
		},
		{
			label: 'Поставщики',
			value: data?.suppliers
		},
		{
			label: 'Товары',
			value: data?.products
		},
		{
			label: 'Пользователи',
			value: data?.users
		},
		{
			label: 'Запросы за 24 часа',
			value: data?.search_requests
		}
	];

	return (
		<div className={styles.wrapper}>
			{statsProductList.map(v => {
				return (
					<div className={styles.item} key={v.label}>
						{v.label}: {formatNumberWithSpaces(v.value)}
					</div>
				);
			})}
		</div>
	);
});
