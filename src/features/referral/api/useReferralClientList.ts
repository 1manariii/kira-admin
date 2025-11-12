import { useQuery } from "@tanstack/react-query";
import { ReferralService } from "shared/services";
import { ClientListResponse } from "shared/services/types/referral.types";

export const useReferralClientList = (
  page: number = 1,
  page_size: number = 50,
  search: string = ""
) => {
  return useQuery<ClientListResponse>({
    queryFn: () => {
      console.log(search);
      return ReferralService.getClientList({
        page,
        page_size,
        search,
      });
    },
    queryKey: ["referral", "client-list", page, page_size, search],
    select: (data) => data,
    retry: 0,
  });
};
