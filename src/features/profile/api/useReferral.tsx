import { useQuery } from '@tanstack/react-query';
import { ReferralService } from '../../../shared/services';

export const useReferralUrl = () => {
	const { isPending, isError, isSuccess, data } = useQuery({
		queryFn: () => ReferralService.getUrl(),
		queryKey: ['get referral'],
		select: ({ data }) => data
	});

	return { isPending, isError, isSuccess, referralUrl: data };
};
