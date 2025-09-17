import { useMutation, UseMutationOptions } from "@tanstack/react-query";
import { ReferralService } from "shared/services";
import { CreateClientRequest, CreateClientResponse } from "shared/services/types/referral.types";

export const useCreateClient = (
  options?: UseMutationOptions<CreateClientResponse, Error, CreateClientRequest>
) => {
  return useMutation<
    CreateClientResponse,
    Error,
    CreateClientRequest
  >({
    mutationFn: (payload: CreateClientRequest) =>
      ReferralService.createClient(payload),
    ...options,
  });
};