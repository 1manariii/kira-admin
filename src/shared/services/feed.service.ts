import { axiosInstance } from '../api';
import { getFeedUrl } from '../api/config';
import { toFormData } from '../utils';
import { TFeed } from './types/feed.service';

const FeedService = {
	async getPriceList() {
		const response = await axiosInstance.get<TFeed.PriceList>(getFeedUrl(``));
		return response;
	},

	async addPriceList(data: TFeed.Create) {
		const { type, file } = data;
		const response = await axiosInstance.post<TFeed.DataTask>(
			getFeedUrl(`/file`),
			toFormData({ file }),
			{ params: { type } }
		);
		return response;
	},

	async getStatus(task_id: string) {
		const response = await axiosInstance.get<TFeed.DataTask>(
			getFeedUrl(`/task/status`),
			{
				params: { task_id }
			}
		);
		return response;
	},
	async getResultTask(task_id: string) {
		const response = await axiosInstance.get<TFeed.ResultResponse>(
			getFeedUrl(`/task/result`),
			{
				params: { task_id }
			}
		);
		return response;
	},
	async refreshToken() {
		const response = await axiosInstance.get<TFeed.Token>(
			getFeedUrl(`/api/token/refresh`)
		);
		return response;
	},
	async getToken() {
		const response = await axiosInstance.get<TFeed.Token>(
			getFeedUrl(`/api/token`)
		);
		return response;
	},

	async addApiPriceList(data: TFeed.CreateApi) {
		const { token, ...rest } = data;
		const response = await axiosInstance.post<TFeed.CreateApi>(
			getFeedUrl(`/api/`),
			{
				data: rest
			},
			{ headers: { 'X-API-Token': token } }
		);
		return response;
	}
};

export default FeedService;
