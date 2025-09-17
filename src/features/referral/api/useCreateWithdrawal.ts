import { useMutation } from "@tanstack/react-query";
import { ReferralService } from "shared/services";
import { CreateWithdrawalRequest, CreateWithdrawalResponse } from "shared/services/types/referral.types";

export const useCreateWithdrawal = () => {
  return useMutation<
    CreateWithdrawalResponse,
    Error,
    CreateWithdrawalRequest
  >({
    mutationFn: (payload: CreateWithdrawalRequest) =>
      ReferralService.createWithdrawal(payload),
  });
};