import { useQuery } from '@tanstack/react-query';
import { PartnerService } from '../../../shared/services';

export const useGetRequestById = (id?: number) => {
	return useQuery({
		queryFn: () => PartnerService.getInfoRequest(id!),
		queryKey: ['getInfoRequest', id],
		enabled: !!id,
		retry: 0,
		select: ({ data }) => data
	});
};
