import { useQuery } from "@tanstack/react-query";
import { ReferralService } from "shared/services";

export const useReferralUrl = () => {
  return useQuery({
    queryFn: () => ReferralService.getUrl(),
    queryKey: ["referral", "url"],
    select: (response) => response.data, // API возвращает string, но axios оборачивает в объект
    retry: 0,
  });
};