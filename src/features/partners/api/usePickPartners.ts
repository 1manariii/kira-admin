import { useQuery } from '@tanstack/react-query';
import PartnerService from '../../../shared/services/partner.service';

export const usePickPartners = (data?: number) => {
	return useQuery({
		queryFn: () => PartnerService.pickPartner(data),
		queryKey: ['use pick partners', data],
		enabled: !!data,
		retry: 0,
		select: ({ data }) => data
	});
};
