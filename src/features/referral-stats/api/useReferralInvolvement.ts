import { useQuery } from "@tanstack/react-query";
import { ReferralStatsService } from "shared/services";
import { TReferralStats } from "shared/services/types";

export const useReferralInvolvement = () => {
	return useQuery<TReferralStats.Involvement>({
		queryFn: () => ReferralStatsService.getStatsInvolvement(),
		queryKey: ['referral', 'involvement'],
		select: (involvement) => involvement,
		retry: 0,
	});
};