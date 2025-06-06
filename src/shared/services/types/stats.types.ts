import { TCommon } from './common.types';

export namespace TStats {
	export type Filter = TCommon.Paginate & {
		start_date?: string | null;
		end_date?: string | null;
	};

	export interface ByDate {
		date: string;
		count: number;
	}

	export interface ProductStats {
		countries: string;
		cities: string;
		suppliers: string;
		products: string;
		users: string;
		search_requests: string;
	}

	export interface Source {
		source: {
			id: number;
			url: string;
			frozen: boolean;
		};
		events: ByDate[];
	}
}
