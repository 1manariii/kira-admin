import axiosInstance from "../api";
import { TDistributor } from "./types/disctibutor.types";
import { getDistributorUrl } from "../api/config";

const DistributorService = {
	async createDistributor(data: TDistributor.Create) {
		const response = await axiosInstance.post<TDistributor.Create>(
			getDistributorUrl(``),
			data
		);
		return response;
	},

	async updateDistributor(data: TDistributor.Update) {
		const response = await axiosInstance.patch<TDistributor.DistributorResponse>(
			getDistributorUrl(`/my`),
			data
		);
		return response;
	}
};

export default DistributorService;

