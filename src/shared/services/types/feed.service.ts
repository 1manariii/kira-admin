export namespace TFeed {
	export type TypeFile = 'XML' | 'XLS';
	export type PriceList = {
		id: number;
		type: string;
		created_at: string;
		files: DataFile[];
	};
	export type DataFile = {
		status: string;
		file: string;
		errors: Error;
		updated_at: string;
	};
	export type Create = {
		type: TypeFile;
		file: File;
	};

	export type DataTask = {
		task_id: string;
		status: string;
	};

	export type Error = { [key: string]: string[] | string };

	export type ResultResponse = Omit<DataFile, 'status'> & {
		id: number;
		feed_id: number;
		type: string;
	};

	export type Token = {
		token: string;
	};

	export type Product = {
		name: string;
		article: string;
		price: string;
		currency: string;
		stock_available: string;
		stock_quantity: string;
		transit_quantity: string;
		manufacturer: string;
		weight: number;
		height: number;
		width: number;
		depth: number;
	};

	export type CreateApi = Token & {
		products: Product[];
	};
}
