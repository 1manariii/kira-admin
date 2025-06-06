import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const defaultSettings = [
	'country_id',
	'article',
	'name',
	'prices',
	'stock_quantity',
	'stock_available',
	'supplier'
];

interface StoreState {
	product: {
		fields: string[];
	};
	project: {
		fields: string[];
	};
	onChangeFieldProject: (field: string) => void;
	onChangeFieldProduct: (field: string) => void;
	setProductFields: (fields: string[]) => void;
}

export const useSettingTableStore = create<StoreState>()(
	persist(
		set => ({
			product: {
				fields: defaultSettings
			},

			project: {
				fields: defaultSettings
			},
			setProductFields: (fields) =>
				set(state => ({
					product: {
						...state.product,
						fields: [...fields]
					}
				})),

			onChangeFieldProduct: field =>
				set(state => {
					const indexItem = state.product.fields.findIndex(v => v === field);
					if (indexItem !== -1) {
						const newField = state.product.fields.filter(
							(item, index) => index !== indexItem
						);
						return {
							product: {
								...state.product,
								fields: newField
							}
						};
					}
					return {
						product: {
							...state.product,
							fields: [...state.product.fields, field]
						}
					};
				}),

			onChangeFieldProject: field =>
				set(state => {
					const indexItem = state.project.fields.findIndex(v => v === field);

					if (indexItem !== -1) {
						const newField = state.project.fields.filter(
							(item, index) => index !== indexItem
						);
						return {
							project: {
								...state.project,
								fields: newField
							}
						};
					}
					return {
						project: {
							...state.project,
							fields: [...state.project.fields, field]
						}
					};
				})
		}),
		{
			name: 'table-store'
		}
	)
);
