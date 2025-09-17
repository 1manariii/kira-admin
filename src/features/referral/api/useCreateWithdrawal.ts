import { useMutation, UseMutationOptions } from "@tanstack/react-query";
import { ReferralService } from "shared/services";
import { CreateWithdrawalRequest, CreateWithdrawalResponse } from "shared/services/types/referral.types";

export const useCreateWithdrawal = (
  options?: UseMutationOptions<CreateWithdrawalResponse, Error, CreateWithdrawalRequest>
) => {
  return useMutation<
    CreateWithdrawalResponse,
    Error,
    CreateWithdrawalRequest
  >({
    mutationFn: (payload: CreateWithdrawalRequest) =>
      ReferralService.createWithdrawal(payload),
    ...options, // 👈 Это позволяет передавать onSuccess, onError и другие опции
  });
};