import { IPaginate, TCommon } from './common.types';
import { TAgent } from './partner.types';
import { TUtils } from './utils.types';

export namespace TSupplier {
	type Status = 'PROCESSING' | 'SUCCESS' | 'FAILED';

	export type SupplerType =
		| 'AGENT'
		| 'DISTRIBUTOR'
		| 'MANUFACTURER'
		| 'STORE'
		| 'WEB_STORE'
		| 'BRAND_DEALER'
		| 'WHOLE_SALER'
		| 'CHAIN_STORE';

	export type Filter = IPaginate & {
		cities_name?: string[];
		search?: string;
		country_ids?: string[];
		manufacturers_ids?: string[];
		min_rating?: string[];
		max_rating?: string[];
	};

	export type FilterShort = IPaginate & {
		type: SupplerType;
	};

	export type Create = {
		name: string;
		city_id: number;
		country_id: string;
		type: SupplerType;
		site_url: string;
		description?: string;
		phone_number?: string;
		email?: string;
		countries_ids: string[];
		warehouse_cities?: string[];
		manufacturers?: number[];

		suppliers_ids?: number[];
	};

	export type Update = Partial<Create>;

	export type Data = {
		id: number;
		name: string;
		description: string;
		logo: string;
		site_url: string;
		rating: string;
		answer_time: string;
		city: string;
		slug: string;
		time_zone: string;
		countries: TUtils.DataCountry[];
		country_id: string;
		type: SupplerType;
		company_types: string[];
		email: string;
		phone_number: string;
		last_updated_at?: string;
	};

	export type DataShort = {
		id: number;
		slug: string;
		name: string;
		type: SupplerType;

		logo: string;
	};

	export type ResponseShort = TCommon.Response<DataShort>;

	export type Response = TCommon.Response<Data>;

	export type SupplierAgent = {
		id: number;
		name: string;
		type: SupplerType;
		logo: string;
		slug: string;
	};

	export interface DataDetail {
		country_id: string;
		status: Status;
		id: number;
		name: string;
		phone_number: string;
		site_url: string;
		description: string;
		logo: string;
		type: SupplerType;
		slug: string;
		currency_id: string;
		city: string;
		count_product: number;
		last_update: string;
		email: string;
		countries_ids: string[];

		company_info: {
			inn: string;
			address: string;
			settlement_bill: string;
		};

		warehouse_cities: string[];
		manufacturers: {
			id: number;
			status: string;
			manufacturer: string;
		}[];
		agent_info: {
			surcharge: number;
			nds: string[];
			working_time: string;
			answer_time: string;
			time_zone: string;
			director: string;
			product_documents: string;
			product_delivery: string;
			// work_days: TPartner.Workdays[];
			work_days: number[];
			settlements: TAgent.Settlements[];
			suppliers: SupplierAgent[];
		};
		manufacturer_info: {
			suppliers: {
				id: number;
				name: string;
				type: string;
				logo: string;
			}[];
		};
	}

	export type RequestCreate = {
		files?: File[];
		theme?: string;
		fio?: string;
		phone_number?: string;
		email?: string;
		contact_method: string;
		format: 'Простое предложение' | 'С печатью и подписью';
		product_availability:
			| 'Только в наличии'
			| 'Частично под заказ'
			| 'Не имеет значения';
		payment_delay: 'С отсрочкой' | 'Полная оплата' | 'Частичная оплата';
		product_delivery: 'До склада' | 'Самовывоз' | 'Свой вариант';
		currency_id: string[];
		comment?: string;
		offer_date: string;
		supplier_id: number;
		project_id: number;
	};

	export type GetListRequests = IPaginate & {
		is_archived: boolean;
	};

	export type CommentData = {
		id: number;
		text: string;
	};

	export type RequestStatus = 'PROCESSING' | 'COMPLETED' | 'ABORTED';
	export type RequestDataMini = {
		id: number;
		theme: string;
		supplier: {
			id: number;
			slug: string;
			name: string;
			countries: TUtils.DataCountry[];
		};
		id_my_review: number;
		project_id: number;
		comments: CommentData[];
		created_at: string;
		closed_at: string;
		status: RequestStatus;
		archived?: boolean;
	};

	export type RequestListResponse = TCommon.Response<RequestDataMini>;

	export type RequestDataDetail = {
		id: number;
		theme: string;
		fio: string;
		phone_number: string;
		email: string;
		contact_method: string;
		format: 'Простое предложение';
		product_availability: 'Только в наличии';
		payment_delay: 'С отсрочкой';
		product_delivery: 'До склада';
		currency_id: string;
		comment: string;
		offer_date: string;
		supplier_id: number;
		project_id: number;
		closed_at: string;
		files: string[];
		comments: CommentData[];
	};

	////////////////////////////////////////////////////////////////////////////////
	export interface ChainStore {
		id: number;
		name: string;
		logo: string;
		site_url: string;
		city: string;
		country_id: string;
		countries: number[];
		answer_time: string;
		time_zone: string;
		rating: number;
	}

	export interface ChainStoreList {
		results: ChainStore[];
		count: number;
		next: string;
		previous: string;
	}

	export type ManufacturerDetail = Omit<
		DataDetail,
		'id' | 'phone_number' | 'director'
	>;

	export interface Review {
		id: number;
		mark: number;
		text: string;
		rep_response: string;
		user_id: number;
		created_at: string;
		likes: number;
		dislikes: number;
		user_reaction: ReviewsScore;
		status: Exclude<TSupplier.RequestStatus, 'PROCESSING'>;
		user: {
			id: number;
			first_name: string;
			last_name: string;
		};
	}

	export interface ReviewsFilter extends IPaginate {
		supplier_id: number;
		order_by?: string;
		slug?: string;
	}

	export interface ReviewCheck {
		user_id: number;
		supplier_id: number;
		supplier_type: SupplerType;
	}

	export interface ReviewsList {
		results: Review[];
		count: number;
		next: string;
		previous: string;
	}

	export interface ReviewsData {
		mark: number;
		text: string;
		rep_response?: string;
	}

	export interface ReviewsSuccess {
		id: number;
		mark: number;
		text: string;
		rep_response: string;
		scores: string;
		user_id: number;
	}

	export interface ReviewComplaint {
		reason: string;
		review_id: number;
	}

	export interface ReviewUpdate {
		mark: number;
		text: string;
	}

	export type ReviewsScore = 'like' | 'dislike';
}
