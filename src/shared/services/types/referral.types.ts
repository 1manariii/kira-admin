export interface CreateClientRequest {
  email: string,
  phone_number: string,
  verify_url: string,
  first_name: string,
  last_name: string
}

export interface CreateClientResponse {
  id: number;
  user_id: number;
  email: string;
  phone: string;
  name: string;
  last_name: string;
  company_name: string;
  telegram_id: number;
  referral_code: string;
  created_at: string;
  updated_at: string;
  status: "ACTIVE" | "PENDING" | "BLOCKED";
}

export interface Client {
  user_id: number;
  email: string;
  phone_number: string;
  first_name: string;
  last_name: string;
  company_name: string;
  profit: string;
  subscription: {
    tariff: string;
    expired_at: string; // ISO дата
    is_demo: boolean;
    is_history: boolean;
  };
}

export interface ClientListResponse {
  count: number; // общее количество клиентов
  results: Client[]; // массив клиентов
  num_pages: number; // ⚠️ ВАЖНО: вместо next_page — общее число страниц
}


export interface CreateWithdrawalRequest {
  contact: string;
  amount: number;
  comment?: string;
}

export interface CreateWithdrawalResponse {
  amount: string;
  created_at: string;
}