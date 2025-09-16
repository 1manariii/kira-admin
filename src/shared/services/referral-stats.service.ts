import axiosInstance from "shared/api";
import { TReferralStats } from "./types/referral-stats.types";
import { getReferralUrl } from "shared/api/config";

const ReferralStatsService = {
  // 🟩 Получение общей статистики по рефералам
  async getStatsSummary(): Promise<TReferralStats.Summary> {
    const response = await axiosInstance.get<TReferralStats.Summary>(
      getReferralUrl("/stats/summary")
    );
    return response.data;
  },

  // 🟩 Получение данных оборота по рефералам
  async getStatsTurnover({
    service,
    start_date,
    end_date,
    interval = "1 month",
    count = 0,
  }: {
    service: string;
    start_date?: string;
    end_date?: string;
    interval?: string;
    count?: number;
  }): Promise<TReferralStats.Turnover> {
    const params = {
      service,
      start_date,
      end_date,
      interval,
      count,
    };

    const response = await axiosInstance.get<TReferralStats.Turnover>(
      getReferralUrl("/stats/turnover"),
      { params }
    );
    return response.data;
  },

  // 🟩 Получение средней стоимости чека
  async getStatsAvgReceipt({
    service,
    start_date,
    end_date,
    interval = "1 month",
    count = 0,
  }: {
    service: string;
    start_date?: string;
    end_date?: string;
    interval?: string;
    count?: number;
  }): Promise<TReferralStats.Turnover> {
    const params = {
      service,
      start_date,
      end_date,
      interval,
      count,
    };

    const response = await axiosInstance.get<TReferralStats.Turnover>(
      getReferralUrl("/stats/avg_receipt"),
      { params }
    );
    return response.data;
  },

  // 🟩 Получение статистики вовлечённости
  async getStatsInvolvement(): Promise<TReferralStats.Involvement> {
    const response = await axiosInstance.get<TReferralStats.Involvement>(
      getReferralUrl("/stats/involvement")
    );
    return response.data;
  },

  // 🟩 Получение конверсии по регистрации
  async getStatsConversionRate({
    start_date,
    end_date,
    interval = "1 month",
    count = 0,
  }: {
    start_date?: string;
    end_date?: string;
    interval?: string;
    count?: number;
  }): Promise<TReferralStats.ConversionRate> {
    const params = {
      start_date,
      end_date,
      interval,
      count,
    };

    const response = await axiosInstance.get<TReferralStats.ConversionRate>(
      getReferralUrl("/stats/conversion_rate"),
      { params }
    );
    return response.data;
  },

  // 🟩 Получение статистики по тарифам
  async getStatsTariff(service: string): Promise<TReferralStats.Tariff> {
    if (!service) {
      throw new Error(
        'Parameter "service" is required. Available values: KIRA, DOSIE, VPN'
      );
    }

    const params = {
      service,
    };

    const response = await axiosInstance.get<TReferralStats.Tariff>(
      getReferralUrl("/stats/tariff"),
      { params }
    );
    return response.data;
  },

  // 🟩 Получение истории начислений
  async getStatsAccrualHistory({
    service,
    page = 1,
    page_size = 10,
  }: {
    service: string;
    page?: number;
    page_size?: number;
  }): Promise<TReferralStats.AccrualHistoryResponse> {
    if (!service) {
      throw new Error(
        'Parameter "service" is required. Available values: KIRA, DOSIE, VPN'
      );
    }

    const params = {
      service,
      page,
      page_size,
    };

    const response = await axiosInstance.get<TReferralStats.AccrualHistoryResponse>(
      getReferralUrl("/stats/accrual_history"),
      { params }
    );
    return response.data;
  },
};

export default ReferralStatsService;

