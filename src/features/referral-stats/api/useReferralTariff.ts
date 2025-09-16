import { useQuery } from "@tanstack/react-query";
import { ReferralStatsService } from "shared/services";
import { TReferralStats } from "shared/services/types";

export const useReferralTariff = (service: string) => {
	return useQuery<TReferralStats.Tariff>({
		queryFn: () => ReferralStatsService.getStatsTariff(service),
		queryKey: ['referral', 'tariff', service],
		select: (tariff) => tariff,
		retry: 0,
		enabled: !!service,
	});
};