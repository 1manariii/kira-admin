import { axiosClassic, axiosInstance } from '../api';
import { getReportUrl } from '../api/config';
import { TReport } from './types';

const ReportService = {
	async createOrder(data: TReport.CreateReport) {
		const response = await axiosClassic.post<string>(
			getReportUrl(`/order`),
			data
		);
		return response;
	},

	async getList(data?: TReport.FindCompany) {
		const response = await axiosInstance.get<TReport.CompanyReportData[]>(
			getReportUrl(`/find`),
			{
				params: data
			}
		);
		return response;
	},

	async checkFreeAccess() {
		const response = await axiosInstance.get<TReport.CheckAccessResponse>(getReportUrl('/can-free'), {
			headers: {
				Authorization: `Bearer ${localStorage.getItem('token') || ''}`
			}
		});
		return response;
	},

	async requestFreeReport(data: TReport.CreateReport) {
		const response = await axiosInstance.post<string>(
			getReportUrl('/subscription'),
			data,
			{
				headers: {
					Authorization: `Bearer ${localStorage.getItem('token') || ''}`
				}
			}
		);
		return response;
	}
};

export default ReportService;
