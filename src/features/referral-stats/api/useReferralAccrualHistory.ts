import { useQuery } from "@tanstack/react-query";
import { ReferralStatsService } from "shared/services";
import { TReferralStats } from "shared/services/types";

export const useReferralAccrualHistory = (
	service: string,
	page: number = 1,
	page_size: number = 10
) => {
	return useQuery<TReferralStats.AccrualHistoryResponse>({
		queryFn: () =>
			ReferralStatsService.getStatsAccrualHistory({
				service,
				page,
				page_size,
			}),
		queryKey: ['referral', 'accrual-history', service, page, page_size],
		select: (accrualHistory) => accrualHistory,
		retry: 0,
		enabled: !!service,
	});
};