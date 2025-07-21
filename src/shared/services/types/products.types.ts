import { ICurrencyValue } from '../../constants/constants';
import { IPaginate, TCommon } from './common.types';
import { TSupplier } from './supplier.types';

export namespace TProduct {
	type Price = {
		price: string;
		currency_id: string;
		symbol: string;
	};

	type ProductSupplier = {
		id: number;
		slug: string;
		name: string;
		type: TSupplier.SupplerType;		
	};

	export type Data = {
		id: number;
		name: string;
		manufacturer: string;
		article: string;
		last_update: string;
		weight: number;
		width: number;
		height: number;
		depth: number;
		stock_quantity: string;
		stock_available: string;
		transit_quantity: string;
		transit_available: string;
		transit_date: string;
		promo_url: string;
		media_urls: string;
		country_id: string;

		supplier: ProductSupplier;
		prices: Price[];
		main_currency?: string;
		main_price?: string;
	};

	export type ProductResponse = TCommon.Response<Data>;

	export type ProductOrder =
		| 'price'
		| ' -price'
		| 'stock_quantity'
		| '-stock_quantity'
		| 'stock_available'
		| '-stock_available'
		| 'transit_available'
		| '-transit_available';

	export type ProductFilter = IPaginate & {
		search: string;
		country?: string[];
		countries_ids?: string[];
		quantity?: number;
		fields: string[];
		currency: ICurrencyValue;
		has_warehouse?: number;
		order_by?: string;
		supplier_type?: string;
	};

	export type ManufactureProduct = {
		id: number;
		name: string;
	};
}
