import { TUtils } from './utils.types';

export namespace TUser {
	export type Data = {
		id: number;
		email: string;
		phone_number: string;
		last_name: string;
		first_name: string;
		gender: string;
		company_id: number;
		is_verified: boolean;
		is_boss: boolean;
		telegram_id: number;
		country: TUtils.DataCountry;
		currency: TUtils.DataCurrencies;
		spoken_language: TUtils.DataLanguage;
	};

	export type Update = {
		first_name?: string;
		last_name?: string;
		phone_number?: string;
		gender?: Gender;
		country_id?: string;
		spoken_language_id?: string;
		currency_id?: string;
	};

	export type Gender = 'male' | 'female';

	export type TelegramConfirm = {
		code: number;
		id: number;
	};
}
