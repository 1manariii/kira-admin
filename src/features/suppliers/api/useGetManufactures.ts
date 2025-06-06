import { useQuery, useQueryClient } from '@tanstack/react-query';
import SupplierService from '../../../shared/services/supplier.service';

export const useGetManufactureById = (id: number) => {
	const queryClient = useQueryClient();

	return useQuery({
		queryFn: () => SupplierService.getManufacturerById(id),
		queryKey: ['get distributor', id],
		select: ({ data }) => data,
		retry: 0
	});
};
