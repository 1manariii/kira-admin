import { IPaginate } from './common.types';
import { TCompany } from './company.types';
import { TProject } from './project.types';
import { TSupplier } from './supplier.types';

export namespace TAgent {
	export type Status = 'PROCESSING' | 'SUCCESS' | 'FAILED';
	export type Workdays = {
		time: string;
		day: number;
	};

	export type Settlements = {
		number: string;
		currency_id: string;
	};

	export type Vendor = {
		vendor: string;
		status: string;
	};

	type SupplierAgent = {
		description?: string;
		city_id: 0;
		phone_number?: string;
		site_url: string;
		email?: string;
		has_warehouse?: boolean;
		name?: string;
		currency_id: string;
		countries_ids: string[];
		country_id: string;

		manufacturers: {
			status: 'string';
			manufacturer_id: 0;
		}[];
	};

	export type Create = {
		supplier: SupplierAgent;
		suppliers_ids: string;
		vendors?: Vendor[];
		// settlements: Settlements[];
		work_days?: Workdays[];
		service_center: string;
		surcharge: number;
		nds: string[];
		working_time?: string;
		answer_time?: string;
		time_zone?: string;
		director?: string;
		product_documents?: string;
		product_delivery?: string;
	};

	export type PickPartner = {
		id: number;
		name: string;
		phone_number: string;
		email: string;
		site_url: string;
		surcharge: string;
		correspond_languages: null | string[];
		speak_languages: null | string[];
		countries: string[];
		supplier_count: number | null;
		product_count: number | null;
		product_ids: number[];
	};

	export type PickPartnerResponse = {
		[x: string]: PickPartner[];
	};

	export type Update = {
		[K in keyof Create]?: Create[K] extends SupplierAgent
			? Partial<SupplierAgent>
			: Create[K];
	};

	export type PartnerData = {
		supplier: SupplierAgent;
		service_center: string;
		suppliers_ids: string;
		vendors: Vendor[];
		settlements: Settlements[];
		work_days: Workdays[];
	};

	export type PartnerResponse = {
		id: number;
		logo: string;
		name: string;
		type: TSupplier.SupplerType;
		nds: boolean;
		site_url: string;
		slug: string;
		currency_id: string;
		description: string;
		city: string;
		phone_number: string;
		working_time: string;
		answer_time: string;
		time_zone: string;
		director: string;
		email: string;
		product_documents: string;
		product_delivery: string;
		has_warehouse: boolean;
		countries_ids: string[];

		partner: {
			surcharge?: string;
			service_center: string;
			status: Status;
			settlements: Settlements[];
			suppliers: TProject.SupplierProject[];
			vendors: Vendor[];
			work_days: Workdays[];
		};
	};

	export type PartnerShortData = {
		company: TCompany.Response;
		id: number;
		logo: string;
		slug: string;
		rating: number;
		time_zone: string;
		answer_time: string;
		site_url: string;
		description: string;
		countries: number[];
		type: string;
	};
	//TODO Устаревшие типы

	export type PartnerDataDetail = PartnerData & {
		id: number;
		countries: number[];
		rating: number;
		files: File[];
		created_at: string;
	};

	export type PartnerFileType = 'SSC' | 'SCC' | 'SWA' | 'SCD';

	export type PartnerFile = {
		type: PartnerFileType;
		file: FormData;
	};

	export type PartnerFileData = PartnerFile & {
		id: number;
	};

	export type PartnerCompanyType =
		| 'Агент (Экспорт/Импорт)'
		| 'Государственная корпорация'
		| 'Государственное предприятие'
		| 'Дилер бренда'
		| 'Дистрибьютор'
		| 'Интернет-магазин'
		| 'Конечный заказчик'
		| 'Магазин'
		| 'Поставщик (Без склада)';

	export type PartnerFilter = IPaginate & {
		country: number[];
		city: string[];
		company_type: PartnerCompanyType[];
		manufacturer: number[];
		min_rating: number;
		max_rating: number;
	};

	export type PartnersList = {
		results: PartnerData[];
		count: number;
		next: string;
		previous: string;
	};

	export type PartnerShort = {
		results: PartnerShortData[];
		count: number;
		next: string;
		previous: string;
	};

	export type RequestStatus = 'PROCESSING' | 'SUCCESS' | 'FAILED';
	export type RequestToPartner = {
		id: number;
		theme: string;
		created_at: string;
		supplier: {
			id: 68;
			slug: 'test-2';
			name: 'ТЕСТ_2';
			countries: [
				{
					id: 'RUS';
					name: 'Россия';
					flag: '/media/flags/RUS.png';
				}
			];
		};

		comments?: { id: number; text: string }[];
		archived: boolean;

		project_id: number;
		status: RequestStatus;
		closed_at: null;
	};

	export type RequestToPartnerDetail = {
		id: number;
		partner: number;
		format: string;
		offer_date: string;
		product_availability: string;
		payment_delay: string;
		product_delivery: string;
		currency: string;
		comment: string;
		theme: string;
		fio: string;
		phone_number: string;
		email: string;
		contact_method: string;
		completed: boolean;
		created_at: string;
	};

	export type FormatPartner = 'SIM' | 'STA';
	export type ProductAvailability = 'ONL' | 'PAR' | 'NOM';
	export type PaymentDelay = 'WIT' | 'FUL' | 'PAR';
	export type PaymentDelivery = 'WAR' | 'SEL' | 'OWN';

	export type RequestToPartnerParams = {
		project_id: number;
		supplier_id: number;
		format: FormatPartner;
		offer_date: string;
		product_availability: ProductAvailability;
		payment_delay: PaymentDelay;
		product_delivery: PaymentDelivery;
		currency_id: string;
		comment?: string;
		theme: string;
		fio: string;
		phone_number: string;
		email: string;
		contact_method: string;
		files: File[];
	};

	export type RequestToPartnerComment = {
		text: string;
		request_id: number;
	};

	export type RequestToPartnerCommentResponse = RequestToPartnerComment & {
		id: number;
	};

	export type RequestToPartnerUpdate = {
		id?: number;
		status?: TSupplier.RequestStatus;
		archived?: boolean;
	};
}
