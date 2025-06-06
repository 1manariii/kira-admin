export namespace TSubscription {
	export type SalesPrice = { one: number; full: number };

	export type DataSalesPrices = {
		1: SalesPrice;
		3: SalesPrice;
		6: SalesPrice;
		12: SalesPrice;
	};

	export type Subscription = {
		tariff_id: number;
		months: number;
	};

	export type SubscriptionPaid = {
		data: Subscription;
		urls: {
			success_url: string;
			fail_url: string;
		};
	};

	export type TariffUser = {
		tariff: {
			id: number;
			name: string;
		};
		bought: string;
		expired_in: string;
		is_demo: boolean;
	};

	export type FeatureData = {
		name: string;
		description: string | null;
	};
	export type DataTariff = {
		id: number;
		name: string;
		price: number;
		sale: number;
		sales_prices: DataSalesPrices;
		features: FeatureData[];
		unavailable_features: FeatureData[];
	};

	export type TariffList = {
		type: string;
		tariffs: DataTariff[];
	};
}
