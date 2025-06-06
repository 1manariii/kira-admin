import { TAgent, TProject } from '.';

export namespace TDistributor {
	export type Create = {
		name: string;
		city_id: number;
		country_id: string;
		site_url: string;
		description?: string;
		phone_number?: string;
		email?: string;
		countries_ids: string[];
		warehouse_cities?: string[];
		manufacturers?: number[];
	};
	export type Update = Partial<Create>;

	export type Manufacture = {
		status: string;
		manufacturer: 'string';
	};

	export type DistributorResponse = {
		id: number;
		logo: string;
		name: string;
		type: string;
		site_url: string;
		slug: string;
		country_id: string;
		description?: string;
		city?: string;
		phone_number?: string;
		email?: string;
		countries_ids?: string[];
		manufacturers: Manufacture[];
		partner?: {
			surcharge: number;
			nds: boolean;
			status: TAgent.Status;
			working_time: string;
			answer_time: string;
			time_zone: string;
			director: string;
			product_documents: string;
			product_delivery: string;
			suppliers: TProject.SupplierProject[];
			settlements: TAgent.Settlements[];
			work_days?: TAgent.Workdays[];
		};
	};
}
