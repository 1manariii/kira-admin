import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import PaymentService from '../../../shared/services/payment.service';

export const useGetStatusPayment = (id?: string) => {
	const [isGetStatus, setGetStatus] = useState(false);
	const response = useQuery({
		queryFn: () => PaymentService.getPaymentById(id!),
		queryKey: ['get payment', id],
		select: ({ data }) => data,
		enabled: !!id,
		refetchInterval: isGetStatus ? false : 10000,
		placeholderData: keepPreviousData,
		retry: 0
	});

	useEffect(() => {
		if (
			response.data?.status === 'COMPLETED' ||
			response.data?.status === 'REJECTED'
		) {
			setGetStatus(true);
		}
		return () => {
			setGetStatus(false);
		};
	}, [response.data, response.error]);

	return response;
};
