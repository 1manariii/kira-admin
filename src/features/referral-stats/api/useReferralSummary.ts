import { useQuery } from "@tanstack/react-query";
import { ReferralStatsService } from "shared/services";
import { TReferralStats } from "shared/services/types";

export const useReferralSummary = () => {
	return useQuery<TReferralStats.Summary>({
		queryFn: () => ReferralStatsService.getStatsSummary(),
		queryKey: ['referral', 'summary'],
		select: (summary) => summary,
		retry: 0,
	});
};