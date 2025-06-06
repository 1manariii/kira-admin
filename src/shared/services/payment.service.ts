import { axiosClassic } from '../api';
import { getPaymentUrl } from '../api/config';
import { TPayment } from './types/payment.types';

const PaymentService = {
	async getPaymentById(id: string) {
		const response = await axiosClassic.get<TPayment.PaymentData>(
			getPaymentUrl(`/${id}`)
		);
		return response;
	}
};

export default PaymentService;
