import { toFormData } from 'axios';
import { axiosInstance } from '../api';
import { getAgentUrl, getProjectUrl, getSupplierUrl } from '../api/config';
import { TAgent } from './types';

const PartnerService = {
	async createPartner(data: TAgent.Create) {
		const response = await axiosInstance.post<TAgent.PartnerResponse>(
			getSupplierUrl(`/agent`),
			data
		);
		return response;
	},

	async updatePartner(data: TAgent.Update) {
		const response = await axiosInstance.patch<TAgent.PartnerResponse>(
			getSupplierUrl(`/agent/my`),
			data
		);
		return response;
	},

	async getInfo() {
		const response = await axiosInstance.get<TAgent.PartnerResponse>(
			getAgentUrl(`/my`)
		);
		return response;
	},

	async addLogo(logo: File) {
		const response = await axiosInstance.patch<TAgent.PartnerResponse>(
			getAgentUrl(`/add/logo`),
			toFormData({ logo })
		);
		return response;
	},

	//TODO устаревшие данные

	async addFile(data: TAgent.PartnerFile) {
		const response = await axiosInstance.post<TAgent.PartnerFileData>(
			getAgentUrl(`/add-file`),
			toFormData(data)
		);
		return response;
	},

	async getPartnersList(data?: TAgent.PartnerFilter) {
		const currentData = Object.entries(data || {}).reduce(
			(acc, [key, value]) => {
				if (!value) return acc;
				if (Array.isArray(value)) return { ...acc, [key]: value.join(',') };
				return { ...acc, [key]: value };
			},
			{}
		);

		const response = await axiosInstance.get<TAgent.PartnerFileData>(
			getAgentUrl(`/all`),
			{ params: currentData }
		);
		return response;
	},

	async sendRequestPartners(data: TAgent.RequestToPartnerParams) {
		const response = await axiosInstance.post<string>(
			getSupplierUrl(`/request`),
			toFormData(data)
		);
		return response;
	},

	async getInfoRequest(id: number) {
		const response = await axiosInstance.get<string>(
			getSupplierUrl(`/request/${id}`)
		);
		return response;
	},

	async addCommentRequest(data: TAgent.RequestToPartnerComment) {
		const response = await axiosInstance.post<TAgent.RequestToPartner>(
			getSupplierUrl(`/request/${data.request_id}/comment`),
			data
		);
		return response;
	},

	async deleteCommentRequest(id: number) {
		const response = await axiosInstance.delete<string>(
			getSupplierUrl(`/request/${id}/comment`)
		);
		return response;
	},

	async updateInfoRequest(id: number, data: TAgent.RequestToPartnerUpdate) {
		const response = await axiosInstance.patch<TAgent.RequestToPartnerUpdate>(
			getSupplierUrl(`/request/${id}`),
			data
		);
		return response;
	},

	async deleteInfoRequest(id: number) {
		const response = await axiosInstance.delete<string>(
			getAgentUrl(`/requests/${id}`)
		);
		return response;
	},

	async pickPartner(id?: number) {
		const response = await axiosInstance.get<TAgent.PickPartnerResponse>(
			getProjectUrl(`/pick/agent`),
			{ params: { project_id: id } }
		);
		return response;
	}
};

export default PartnerService;
