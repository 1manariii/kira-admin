import { axiosInstance } from '../api';
import { getProductUrl } from '../api/config';
import { fetchParams } from '../utils';
import { TProduct } from './types/products.types';

const ProductService = {
	async getList(data?: TProduct.ProductFilter) {
		const response = await axiosInstance.get<TProduct.ProductResponse>(
			getProductUrl(``),
			{ params: fetchParams(data) }
		);
		return response;
	},

	async getProductCounty(data?: TProduct.ProductFilter) {
		const response = await axiosInstance.get<string[]>(
			getProductUrl(`/country`),
			{ params: fetchParams(data) }
		);
		return response;
	},

	async getProductSuppliers(data?: TProduct.ProductFilter) {
		const response = await axiosInstance.get<string[]>(
			getProductUrl(`/supplier_type`),
			{ params: fetchParams(data) }
		);
		return response;
	},

	async getManufactureList() {
		const response = await axiosInstance.get<TProduct.ManufactureProduct[]>(
			getProductUrl(`/manufacturer`)
		);
		return response;
	}
};

export default ProductService;
