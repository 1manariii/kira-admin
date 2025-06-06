export namespace TReport {
	export type CreateReport = {
		inn: string;
		email: string;
		success_url: string;
		fail_url: string;
	};

	export type FindCompany = {
		query: string;
	};

	export type CompanyReportData = {
		type: string;
		inn: string;
		name: string;
		date: string;
		address: string;
		manager: string;
	};
	export interface CheckAccessResponse {
		status: number;
	}
}
