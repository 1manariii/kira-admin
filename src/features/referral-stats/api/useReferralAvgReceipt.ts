import { useQuery } from "@tanstack/react-query";
import { ReferralStatsService } from "shared/services";
import { TReferralStats } from "shared/services/types";

export const useReferralAvgReceipt = (
	service: string,
	start_date?: string,
	end_date?: string,
	interval?: string,
	count?: number
) => {
	return useQuery<TReferralStats.AvgReceipt>({
		// @ts-ignore
		queryFn: () =>
			ReferralStatsService.getStatsAvgReceipt({
				service,
				start_date,
				end_date,
				interval,
				count,
			}),
		queryKey: [
			'referral',
			'avg-receipt',
			service,
			start_date,
			end_date,
			interval,
			count,
		],
		select: (avgReceipt) => avgReceipt,
		retry: 0,
		enabled: !!service,
	});
};