import { TUser } from './user.types';
import { TUtils } from './utils.types';

export namespace TCompany {
	export type Request = {
		inn: string;
		country: string;
	};

	type BusinessType = {
		id: number;
		name: string;
	};

	export type Response = {
		id: number;
		inn: string;
		name: string;
		type: number[];
		english_name: string;
		address: string;
		bank_name: string;
		bank_code: string;
		settlement_bill: string;
		juridical_address: string;
		max_users: number;
		city?: string;
		country_id?: number;
		business_types: BusinessType[];
		speak_languages: TUtils.DataLanguage[];
		correspond_languages: TUtils.DataLanguage[];
	};

	export type Data = {
		inn: string;
		name: string;
		type: number[];
		english_name: string;
		address: string;
		bank_name: string;
		bank_code: string;
		settlement_bill: string;
		speak_languages: number[];
		correspond_languages: number[];
		business_types_ids: number[];
		city: string;
		speak_languages_ids: string[];
		correspond_languages_ids: string[];
	};

	export type DataUpdate = Partial<Data> & {
		country_id?: number;
	};

	export type InnInfo = {
		inn: number;
		director: string;
		name: string;
		full_name: string;
		english_name: string;
		ogrn: string;
		kpp: string;
		juridical_address: string;
		license: boolean;
	};

	export type EmployeesCompany = {
		id: number;
		email: string;
		first_name: string;
		last_name: string;
		gender: TUser.Gender;
		is_boss: boolean;
	};

	export type IncreaseCompany = {
		new_max: number;
	};

	export type IncreaseResponse = IncreaseCompany & {
		id: number;
		new_max: number;
		completed: boolean;
		user_id: number;
		company_id: number;
		created_at: string;
	};

	export type InviteCompany = {
		invite_url: string;
		email: string;
	};

	export type CompanyType = {
		id: 0;
		name: string;
		key: string;
	};
}
