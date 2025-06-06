import { ProductWrapperFilter } from '../../../../entities/product';
import {
	PriceJSX
} from '../../../../shared/assets/svg/filter';

import { FilterDropdown } from '../../../../entities/suppliers/filter-dropdown';
import { sortList } from '../../constants';
import { FC, memo, useEffect, useState } from 'react';
import { FieldValues, UseFormReturn } from 'react-hook-form';
import { useNavigate } from 'react-router';
import { TCommon, TUtils } from '../../../../shared/services/types';
import { FormWrapper } from '../../../../shared/ui/form/form-wrapper';
import { Input } from '../../../../shared/ui/form/input';
import { declineWords } from '../../../../shared/utils';
import { createStringFromObject } from '../../../../widgets/products/helpers';
import styles from './product.module.scss';
import { WarehouseList } from './warehouseList';

interface IProps {
	countriesList: TUtils.DataCountry[];
	suppliersList: TCommon.TOptionOther[];
	onChange: (type: string, value: any) => void;
	params: { [x: string]: string | string[] } | null;
	methods: UseFormReturn<FieldValues, any, any>;
	onClear?: () => void;
	onSubmit?: () => void;
	allCount?: number;
	[x: string]: any;
}
export const FilterProduct: FC<IProps> = memo(
	({
		countriesList,
		suppliersList,
		onChange,
		params,
		methods,
		onClear,
		onSubmit,
		allCount
	}) => {
		const navigate = useNavigate();
		const [warehouseActive, setWarehouseActive] = useState<number[] | null>(
			null
		);

		const defaultFields = ['search', 'currency_id', 'order_by'];

		const isHaveFilter =
			Object.keys(params || {}).some(v => !defaultFields.includes(v)) ||
			params?.order_by !== 'price';

		const onClearFilter = () => {
			const nav = {
				search: params?.search.toString(),
				order_by: 'price',
				currency_id: params?.currency_id
			};

			const navString = createStringFromObject(nav);

			const searchPath = `/search/?${navString}`;
			setWarehouseActive([]);
			onClear?.();
			navigate(searchPath);
		};

		const onClickWarehouseActive = (id: number) => {
			setWarehouseActive(prev => {
				if (!prev) return [id];
				if (prev.includes(id)) {
					const cleanFilter = prev.filter(v => v !== id);
					return cleanFilter;
				}
				return [...prev, id];
			});
		};

		useEffect(() => {
			if (Array.isArray(params?.stock_available)) {
				setWarehouseActive(params?.stock_available?.map(v => +v));
			}
		}, [JSON.stringify(params?.stock_available)]);

		const countriesDefault = countriesList.filter(v =>
			params?.countries_ids?.includes(v.id)
		);

		return (
			<div className={styles.wrapperFilter}>
				<div className={styles.wrapper}>
					<ProductWrapperFilter
						icon={
							<svg xmlns="http://www.w3.org/2000/svg" width="14" height="15" viewBox="0 0 14 15" fill="none">
								<path d="M10.0625 11.875L10.0625 10.4167M10.0625 3.125L13.125 6.13281M10.0625 3.125L7 6.13281M10.0625 3.125L10.0625 8.22917" stroke="#222222" strokeLinecap="round" stroke-linejoin="round" />
								<path d="M3.9375 11.875L7 8.86719M3.9375 11.875L0.875 8.86719M3.9375 11.875L3.9375 6.77083M3.9375 3.125V4.58333" stroke="#222222" strokeLinecap="round" stroke-linejoin="round" />
							</svg>
						}
						name='Сортировка'
						onClick={onSubmit}
					>
						<FilterDropdown
							classNameWrapper={styles.sort}
							isRadio
							options={sortList || []}
							defaultValue={sortList.filter(v =>
								params?.order_by?.includes(v.id)
							)}
							onSelect={data => {
								onChange('sort', data);
							}}
						/>
					</ProductWrapperFilter>
					<ProductWrapperFilter
						icon={
							<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
								<g clip-path="url(#clip0_2911_10953)">
									<path d="M4 3.14037C4.52016 3.61406 5.5917 4.90879 5.71654 6.29827C5.80008 7.22806 6.26315 8.03308 7 8.42071C7.29242 8.57453 7.62796 8.66262 8 8.66669C8.50325 8.67218 9.01223 8.30862 9.01093 7.80533C9.01053 7.6497 8.98484 7.49058 8.94464 7.34419C8.88874 7.14057 8.88378 6.90632 9 6.66669C9.40659 5.82838 10.2063 5.6032 10.8399 5.14792C11.1209 4.94601 11.3773 4.733 11.4903 4.56142C11.8024 4.08774 12.1145 3.14037 11.9585 2.66669" stroke="#222222" />
									<path d="M14.667 8.66663C14.4474 9.28732 14.292 10.9166 11.8125 10.9425C11.8125 10.9425 11.2835 10.9425 10.667 11.0893M8.95797 12.1839C8.43098 13.177 8.73839 14.2528 8.95797 14.6666" stroke="#222222" strokeLinecap="round" />
									<path d="M4.66634 13.7747C5.64692 14.342 6.78538 14.6666 7.99967 14.6666C11.6816 14.6666 14.6663 11.6819 14.6663 7.99996C14.6663 4.31806 11.6816 1.33329 7.99967 1.33329C4.31778 1.33329 1.33301 4.31806 1.33301 7.99996C1.33301 9.21425 1.65766 10.3527 2.22489 11.3333" stroke="#222222" strokeLinecap="round" />
								</g>
								<defs>
									<clipPath id="clip0_2911_10953">
										<rect width="16" height="16" fill="white" />
									</clipPath>
								</defs>
							</svg>
						}
						name='Страна'
						mode='large'
						onClick={onSubmit}
					>
						<FilterDropdown
							isSearch
							options={countriesList || []}
							defaultValue={countriesDefault}
							onSelect={data => {
								onChange('country', data);
							}}
						/>
					</ProductWrapperFilter>
					<ProductWrapperFilter
						icon={<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
							<g clip-path="url(#clip0_2911_10949)">
								<path d="M14.6559 6.66671C14.6312 5.79266 14.5481 5.23541 14.2681 4.75987C13.8698 4.08353 13.1526 3.70715 11.7181 2.95439L10.3848 2.25469C9.2144 1.64048 8.62919 1.33337 7.99967 1.33337C7.37016 1.33337 6.78495 1.64048 5.61454 2.25468L4.2812 2.95439C2.84676 3.70715 2.12954 4.08353 1.73127 4.75987C1.33301 5.43621 1.33301 6.27782 1.33301 7.96105V8.03903C1.33301 9.72226 1.33301 10.5639 1.73127 11.2402C2.12954 11.9166 2.84676 12.2929 4.2812 13.0457L5.61454 13.7454C6.78495 14.3596 7.37016 14.6667 7.99967 14.6667C8.62919 14.6667 9.2144 14.3596 10.3848 13.7454L11.7181 13.0457C13.1526 12.2929 13.8698 11.9166 14.2681 11.2402C14.5481 10.7647 14.6312 10.2074 14.6559 9.33337" stroke="#222222" strokeLinecap="round" />
								<path d="M14 5L11.3333 6.33333M8 8L2 5M8 8V14.3333M8 8C8 8 9.82843 7.08579 11 6.5C11.1302 6.43491 11.3333 6.33333 11.3333 6.33333M11.3333 6.33333V8.66667M11.3333 6.33333L5 3" stroke="#222222" strokeLinecap="round" />
							</g>
							<defs>
								<clipPath id="clip0_2911_10949">
									<rect width="16" height="16" fill="white" />
								</clipPath>
							</defs>
						</svg>}
						name='На складе'
						onClick={onSubmit}
					>
						<WarehouseList
							warehouseActive={warehouseActive}
							onChange={v => {
								onClickWarehouseActive(v.value);
								onChange('warehouse', v);
							}}
						/>
					</ProductWrapperFilter>
					<ProductWrapperFilter
						icon={
							<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
								<circle cx="7.99967" cy="4.00004" r="2.66667" stroke="#222222" />
								<path d="M9.99968 13.7433C9.39351 13.9079 8.71541 14 7.99968 14C5.42235 14 3.33301 12.8061 3.33301 11.3333C3.33301 9.86053 5.42235 8.66663 7.99968 8.66663C10.577 8.66663 12.6663 9.86053 12.6663 11.3333C12.6663 11.5635 12.6153 11.7869 12.5193 12" stroke="#222222" strokeLinecap="round" />
							</svg>
						}
						name='Поставщик'
						onClick={onSubmit}
					>
						<FilterDropdown
							options={suppliersList || []}
							classNameWrapper={styles.sort}
							defaultValue={suppliersList.filter(v =>
								//@ts-ignore
								params?.supplier_type?.includes(v.id)
							)}
							onSelect={data => {
								onChange('distributer', data);
							}}
						/>
					</ProductWrapperFilter>
					<ProductWrapperFilter
						icon={
							<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
								<g clip-path="url(#clip0_2914_10856)">
									<path d="M10.7576 3.1523C9.72724 2.12195 9.21206 1.60677 8.54366 1.41507C7.87525 1.22338 7.16534 1.3872 5.74551 1.71485L4.92672 1.90381C3.73221 2.17946 3.13496 2.31729 2.72597 2.72628C2.31698 3.13526 2.17916 3.73252 1.9035 4.92703L1.71455 5.74581C1.3869 7.16564 1.22307 7.87556 1.41477 8.54396C1.60646 9.21237 2.12164 9.72755 3.152 10.7579L4.37175 11.9777C6.16441 13.7703 7.06074 14.6666 8.17455 14.6666C9.28837 14.6666 10.1847 13.7703 11.9774 11.9777C13.77 10.185 14.6663 9.28867 14.6663 8.17486C14.6663 7.27987 14.0876 6.52531 12.9302 5.33331" stroke="#222222" strokeLinecap="round" />
									<path d="M5.73763 7.2526C6.47401 7.2526 7.07096 6.65565 7.07096 5.91927C7.07096 5.18289 6.47401 4.58594 5.73763 4.58594C5.00125 4.58594 4.4043 5.18289 4.4043 5.91927" stroke="#222222" strokeLinecap="round" />
									<path d="M7.69442 12.3332L8.36104 11.6665M12.3471 7.68032L9.99992 10.0275" stroke="#222222" strokeLinecap="round" />
								</g>
								<defs>
									<clipPath id="clip0_2914_10856">
										<rect width="16" height="16" fill="white" />
									</clipPath>
								</defs>
							</svg>
						}
						name='Цена'
						mode='large'
						onClick={onSubmit}
					>
						<FormWrapper methods={methods}>
							<div className={styles.prices}>
								<div className={styles.priceItem}>
									<div className={styles.priceName}>От</div>
									<div className={styles.priceName}>
										<Input
											mod='ultra_small'
											type='number'
											control={methods.control}
											name={`minPrice`}
											noMargin
											onChange={data => {
												onChange('price', data);
											}}
										/>
									</div>
								</div>
								<div className={styles.priceItem}>
									<div className={styles.priceName}>До</div>
									<div className={styles.priceName}>
										<Input
											mod='ultra_small'
											control={methods.control}
											type='number'
											name='maxPrice'
											noMargin
											onChange={data => {
												onChange('price', data);
											}}
										/>
									</div>
								</div>
							</div>
						</FormWrapper>
					</ProductWrapperFilter>
					{isHaveFilter && (
						<div className={styles.clearFilter} onClick={onClearFilter}>
							Сбросить
							<span>×</span>
						</div>
					)}

					{allCount ? (
						<div className={styles.search}>
							По запросу {params?.search} найдено{' '}
							{declineWords(allCount, ['товар', 'товара', 'товаров'])}
						</div>
					) : (
						<div className={styles.search}>
							По запросу {params?.search} не найдено товаров
						</div>
					)}
				</div>
			</div>
		);
	}
);
