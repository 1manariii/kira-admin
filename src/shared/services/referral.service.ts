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

  async getClientList({
    page = 1,
    page_size = 50,
    search = "",
    type, 
  }: {
    page?: number;
    page_size?: number;
    search?: string;
    type?: string[]; 
  }) {
    // Собираем параметры только с "истинными" значениями (но page/page_size нужны всегда)
    const params: Record<string, any> = {
      page,
      page_size,
    };

    // Добавляем search ТОЛЬКО если он есть и не пустой
    if (search && search.trim()) {
      params.search = search.trim();
    }

    // 🔑 Ключевое: добавляем type как повторяющийся query-параметр
    if (type && type.length > 0) {
      // Axios автоматически преобразует массив в `?type=A&type=B`, если передать как params.type = [...]
      params.type = type;
    }

    const response = await axiosInstance.get<ClientListResponse>(
      getReferralUrl("/client"),
      { params }
    );

    return response.data;
  },

  async createWithdrawal(
    request: CreateWithdrawalRequest
  ): Promise<CreateWithdrawalResponse> {
    const response = await axiosInstance.post<CreateWithdrawalResponse>(
      getReferralUrl("/withdrawal"),
      request
    );

    return response.data;
  },
};

export default ReferralService;
