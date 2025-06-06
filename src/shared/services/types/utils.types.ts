export namespace TUtils {
	export type DataCountry = {
		id: string;
		name: string;
		flag: string;
		english_name: string;
		region: string;
	};

	export type DataCity = {
		id: number;
		name: string;
		country_id: string;
	};

	export type RegionCounty = Record<string, DataCountry[]>;
	export type RegionGroup = {
		name: string;
		items: TUtils.DataCountry[];
	};

	export type DataCurrencies = {
		id: string;
		country_id: string;
	};

	export type ExchangeData = {
		base: string;
		current: string | null;
		created_at: string;
	};

	export type CurrenciesExchange = {
		[key: string]: ExchangeData;
	};

	export type DataDelivery = {
		id: number;
		name: string;
	};

	export type DataLanguage = {
		id: string;
		name: string;
		country_id: string;
		original_name: string;
	};
}
