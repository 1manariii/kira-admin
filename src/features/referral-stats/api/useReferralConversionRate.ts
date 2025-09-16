import { useQuery } from "@tanstack/react-query";
import { ReferralStatsService } from "shared/services";
import { TReferralStats } from "shared/services/types";

export const useReferralConversionRate = (
	start_date?: string,
	end_date?: string,
	interval?: string,
	count?: number
) => {
	return useQuery<TReferralStats.ConversionRate>({
		queryFn: () =>
			ReferralStatsService.getStatsConversionRate({
				start_date,
				end_date,
				interval,
				count,
			}),
		queryKey: [
			'referral',
			'conversion-rate',
			start_date,
			end_date,
			interval,
			count,
		],
		select: (conversionRate) => conversionRate,
		retry: 0,
	});
};