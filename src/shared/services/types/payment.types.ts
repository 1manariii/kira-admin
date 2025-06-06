export namespace TPayment {
	export type TStatus = 'NEW' | 'PENDING' | 'REJECTED' | 'PAID' | 'COMPLETED' | 'IN_PROGRESS';

	export type PaymentData = {
		id: string;
		email: string;
		amount: string;
		status: TStatus;
		service_id: string;
		created_at: string;
	};
}
