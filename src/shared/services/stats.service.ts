import { axiosInstance } from '../api';
import { getStatsUrl } from '../api/config';
import { TStats } from './types/stats.types';

const StatsService = {
	async getViewProduct(data?: TStats.Filter) {
		const response = await axiosInstance.get<TStats.ByDate[]>(
			getStatsUrl(`/product/view`),
			{
				params: data
			}
		);
		return response;
	},

	async getStatProduct() {
		const response = await axiosInstance.get<TStats.ProductStats>(
			getStatsUrl(`/summary`)
		);
		return response;
	},
	async getView(data?: TStats.Filter) {
		const response = await axiosInstance.get<TStats.ByDate[]>(
			getStatsUrl(`/views`),
			{
				params: data
			}
		);
		return response;
	},
	async getCountProduct(data?: TStats.Filter) {
		const response = await axiosInstance.get<TStats.ByDate[]>(
			getStatsUrl(`/product/count`),
			{
				params: data
			}
		);
		return response;
	}
};

export default StatsService;
