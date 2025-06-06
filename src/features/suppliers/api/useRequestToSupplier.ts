import { useQuery } from '@tanstack/react-query';
import { SupplierService } from '../../../shared/services';
import { TSupplier } from '../../../shared/services/types';

export const useRequestToSupplier = (data?: TSupplier.GetListRequests) => {
	return useQuery({
		queryFn: () => SupplierService.getRequestPartnersList(data),
		queryKey: ['get request supplier', data],
		select: ({ data }) => data,
		retry: 0
	});
};
