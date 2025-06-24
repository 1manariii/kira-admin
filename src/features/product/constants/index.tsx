import { InfoIconJSX } from '../../../shared/assets/svg/common';
export const warehouseList = [
	{
		label: {
			icon: `★`,
			text: '1-4 шт.'
		},
		value: 1
	},
	{
		label: {
			icon: `★★`,
			text: '5-9 шт'
		},
		value: 2
	},
	{
		label: {
			icon: `★★★`,
			text: '10-99 шт.'
		},
		value: 3
	},
	{
		label: {
			icon: `★★★★`,
			text: '100-999 шт.'
		},
		value: 4
	},
	{
		label: {
			icon: `★★★★★`,
			text: '1000 и более шт.'
		},
		value: 5
	},
	{
		label: {
			icon: <InfoIconJSX />,
			text: 'уточняйте.'
		},
		value: 0
	}
];

export const sortList = [
	{
		name: 'По дате обновления',
		id: '-updated_at'
	},
	{
		name: 'По возрастанию цены',
		id: 'price'
	},
	{
		name: 'По убыванию цены',
		id: '-price'
	},
	{
		name: 'По возрастанию кол-во',
		id: 'stock_available'
	},
	{
		name: 'По убыванию кол-во',
		id: '-stock_available'
	}
];
