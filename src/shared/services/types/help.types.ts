export namespace THelper {
	export type FeedbackRequest = {
		theme: string;
		fio: string;
		email: string;
		message: string;
		file?: string;
		site_url?: string;
	};

	export interface IHelp {
		question: string;
		answer: string;
	}

	export interface IDistributorRequest {
		name: string;
		site_url: string;
		message: string;
	}
}
