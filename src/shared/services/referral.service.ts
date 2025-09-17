import { axiosInstance } from "../api";
import { getReferralUrl } from "../api/config";
import {
  ClientListResponse,
  CreateClientRequest,
  CreateClientResponse,
  CreateWithdrawalRequest,
  CreateWithdrawalResponse,
} from "./types/referral.types";

const ReferralService = {
  async getUrl() {
    const response = await axiosInstance.get<string>(getReferralUrl(`/url`));
    return response;
  },

  async createClient({
    email,
    phone_number,
    verify_url,
    first_name,
    last_name,
  }: CreateClientRequest) {
    const payload = {
      email,
      phone_number,
      verify_url,
      first_name,
      last_name,
    };

    const response = await axiosInstance.post<CreateClientResponse>(
      getReferralUrl("/client"),
      payload
    );

    return response.data;
  },

  async getClientList({ page = 1, page_size = 50, search = "" }) {
    const params = {
      page,
      page_size,
      search,
    };

    const response = await axiosInstance.get<ClientListResponse>(
      getReferralUrl("/client/list"),
      { params }
    );

    return response.data;
  },

    async createWithdrawal(request: CreateWithdrawalRequest): Promise<CreateWithdrawalResponse> {
    const response = await axiosInstance.post<CreateWithdrawalResponse>(
      getReferralUrl("/withdrawal"),
      request
    );

    return response.data;
  },
};

export default ReferralService;
