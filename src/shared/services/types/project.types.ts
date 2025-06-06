import { IPaginate, TCommon } from './common.types';
import { TSupplier } from './supplier.types';

export namespace TProject {
	export type Filter = IPaginate & {
		order_by?: string[];
		start_date?: string;
		end_date?: string;
		currency_id?: string;
		is_employees_projects: boolean;
	};

	type Comment = {
		id: number;
		text: string;
		project_id: number;
		created_at: string;
		user: {
			first_name: string;
			id: 4;
			last_name: string;
		};
	};

	export type SupplierProject = {
		id: number;
		name: string;
		slug: string;
		type: TSupplier.SupplerType;
	};

	export type ProjectProduct = {
		id: number;
		article: string;
		count: number;
		price: string;
		name: string;
		currency_id: string;
		country_id: string;
		stock_quantity: string;
		stock_available: string;
		transit_quantity: string;
		supplier: SupplierProject;
		project_id: number;
	};

	export type Create = {
		name: string;
		color?: string;
		parent_id?: number;
	};

	interface IOwner {
		id: number;
		first_name: string;
		last_name: string;
		email: string;
	}

	export type DataMini = {
		id: number;
		name: string;
		color: string;
		parent_id: string;
		products_count: number;
		total_price: string;
		created_at: string;
		updated_at: string;
		total_product_count: number;
		currency_id: string;
		responsible_user?: {
			id: number;
			full_name: string;
		};
		owner?: IOwner
	};

	export type ProjectResponse = TCommon.Response<DataMini>;

	export type Data = {
		id: number;
		name: string;
		color: string;
		parent_id: number;
		created_at: string;
		updated_at: string;
		project_products: ProjectProduct[];
		subproject_products: ProjectProduct[];
		comments: Comment[];
	};

	export type Update = Partial<Create>;

	export type UpdateProductCount = {
		product_id: number;
	};

	export type UserToProject = {
		user_id: number;
	};

	export type CommentRequest = {
		text: string;
	};

	export type Info = {
		fields?: string[];
	};

	export type AddProduct = {
		count: number;
		product_supplier_id: number;
	};
}
