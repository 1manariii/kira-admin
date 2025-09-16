import { useQuery } from "@tanstack/react-query";
import { ReferralStatsService } from "shared/services";
import { TReferralStats } from "shared/services/types";

export const useReferralTurnover = (
	service: string,
	start_date?: string,
	end_date?: string,
	interval?: string,
	count?: number
) => {
	return useQuery<TReferralStats.Turnover>({
		queryFn: () =>
			ReferralStatsService.getStatsTurnover({
				service,
				start_date,
				end_date,
				interval,
				count,
			}),
		queryKey: [
			'referral',
			'turnover',
			service,
			start_date,
			end_date,
			interval,
			count,
		],
		select: (turnover) => turnover,
		retry: 0,
		enabled: !!service, // Не запускать, если service не передан
	});
};