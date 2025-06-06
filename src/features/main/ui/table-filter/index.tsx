import clsx from 'clsx';
import { WarehouseList } from '../../../product/ui/product-filters/warehouseList';
import { FC } from 'react';
import { FieldValues, UseFormReturn } from 'react-hook-form';
import { useIsMobile } from '../../../../shared/hooks/useIsMobile';
import { TCommon, TUtils } from '../../../../shared/services/types';
import { Input } from '../../../../shared/ui/form/input';
import { FilterDropdown } from './slices';

interface IProps {
	isOpen?: boolean;
	toggleSidebar: () => void;
	onSubmit: () => void;
	hasWarehouse: string;
	quantityParam: string[];
	onQuantityChange: any;
	onWareHouseChange: any;
	onWareHouseChangeCount?: any;
	countries?: TUtils.RegionGroup[];
	onCountryChange: any;
	countryParam: any;
	distributerList: TCommon.TOption[];
	distributerParam: any;
	onDistributerChange: any;
	methods?: UseFormReturn<FieldValues, any, any>;
	params?: { [x: string]: any };
	isProject?: boolean
}
export const TableFilter: FC<IProps> = ({
	isOpen,
	toggleSidebar,
	onSubmit,
	hasWarehouse,
	quantityParam,
	onQuantityChange,
	onWareHouseChange,
	onWareHouseChangeCount,
	countries,
	countryParam,
	onCountryChange,
	distributerList,
	distributerParam,
	onDistributerChange,
	methods,
	params,
	isProject = false
}) => {
	const { isMobile } = useIsMobile(1024);
	const quantityList = [
		{
			name: 'quantity',
			label: 'Только в наличии',
			value: '0'
		},
		{
			name: 'quantity',
			label: 'В наличии или в транзите',
			value: '1'
		},
		{
			name: 'warehouse',
			label: 'Без склада',
			value: '0'
		}
	];
	return (
		<>
			<div
				onClick={toggleSidebar}
				className={clsx('overlay', isOpen && 'open')}
			/>
			<div className={clsx('sidebar', isOpen && 'open')}>
				<nav className={`sidebar-nav`}>
					<div className='search-filter__header'>
						{isProject ? 'Фильтр' : 'Настройка таблицы' }  
						<button className='sidebar-close' onClick={toggleSidebar}>
							<svg
								width='37'
								height='37'
								viewBox='0 0 37 37'
								fill='none'
								xmlns='http://www.w3.org/2000/svg'
							>
								<path
									d='M22.875 14.125L14.125 22.875M14.125 14.125L22.8749 22.875'
									// stroke='#8A7DE7'
									stroke='white'
									strokeWidth='1.5'
									strokeLinecap='round'
								/>
								<path
									d='M36 18.5C36 26.7496 36 30.8744 33.4372 33.4372C30.8744 36 26.7496 36 18.5 36C10.2504 36 6.12563 36 3.56282 33.4372C1 30.8744 1 26.7496 1 18.5C1 10.2504 1 6.12563 3.56282 3.56282C6.12563 1 10.2504 1 18.5 1C26.7496 1 30.8744 1 33.4372 3.56282C35.1412 5.26686 35.7122 7.66147 35.9036 11.5'
									// stroke='#8A7DE7'
									stroke='white'
									strokeWidth='1.5'
									strokeLinecap='round'
								/>
							</svg>
						</button>
					</div>
					<div className='sidebar-filter-wrapper'>
						<FilterDropdown title='Фильтр по наличию'>
							{quantityList && quantityList.map(item => {
								const isChecked =
									item.name === 'warehouse'
										? hasWarehouse === item.value
										: quantityParam.includes(item.value);

								const onChange =
									item.name === 'warehouse'
										? onWareHouseChange
										: onQuantityChange;
								return (
									<label key={item.label} className='sidebar-nav-options'>
										<input
											type='checkbox'
											name={item.name}
											value={item.value}
											checked={isChecked}
											onChange={onChange}
										/>
										<span>{item.label}</span>
									</label>
								);
							})}
						</FilterDropdown>
						<FilterDropdown title='	Фильтр по складу'>
							<WarehouseList
								warehouseActive={params?.stock_available}
								onChange={v => {
									onWareHouseChangeCount?.(v);
								}}
							/>
						</FilterDropdown>
						<>
							<FilterDropdown title='	Фильтр по странам'>
								{countries?.map(item => {
									return (
										<FilterDropdown
											key={item.name}
											title={item.name || 'Неизвестно'}
										>
											{item.items.map(i => (
												<label key={i.id} className='sidebar-nav-options'>
													<input
														type='checkbox'
														name='county'
														value={i.id}
														checked={countryParam?.includes(i.id.toString())}
														onChange={onCountryChange}
													/>
													<span>{i.name}</span>
												</label>
											))}{' '}
										</FilterDropdown>
									);
								})}
							</FilterDropdown>

							<FilterDropdown title='Выбор поставщика'>
								{distributerList.map(item => (
									<label className='sidebar-nav-options' key={item.value}>
										<input
											type='checkbox'
											name='supplier'
											value={item.value}
											onChange={onDistributerChange}
											checked={distributerParam?.includes(item.value)}
										/>
										<span>{item.label}</span>
									</label>
								))}
							</FilterDropdown>
						</>
						{methods && (
							<FilterDropdown title='Фильтр по цене'>
								<div className='flex'>
									<Input
										type='number'
										control={methods.control}
										name={`minPrice`}
										label='Мин. цена'
										placeholder='Мин. цена'
									/>
									<div style={{ marginBottom: '20px' }}>-</div>
									<Input
										type='number'
										control={methods.control}
										name={`maxPrice`}
										label='Макс. цена'
										placeholder='Макс. цена'
									//@ts-ignore
									/>
								</div>
							</FilterDropdown>
						)}
					</div>

					<div>
						<button className='filter-apply' onClick={onSubmit}>
							Применить
						</button>
					</div>
				</nav>
			</div>
		</>
	);
};
