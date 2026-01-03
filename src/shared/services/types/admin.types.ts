// ./types/admin.types.ts

export namespace TAdmin {
  // 🔹 Базовые вложенные сущности
  export type Company = {
    id: number;
    inn: string;
    name: string;
    created_at: string; // ISO 8601
  };

  export type Subscription = {
    id: number;
    bought: string;
    expired_in: string;
    is_demo: boolean;
    tariff_id: number;
    tariff_name: string;
  };

  // 🔹 Полная модель пользователя (для /user/{id} и ответа после update)
  export type User = {
    id: number;
    email: string;
    phone_number: string | null;
    first_name: string | null;
    last_name: string | null;
    gender: 'male' | 'female' | 'other' | null;
    telegram_id: number | null;
    is_superuser: boolean;
    is_staff: boolean;
    is_verified: boolean;
    is_boss: boolean;
    country_id: string | null;
    spoken_language_id: string | null;
    currency_id: string | null;
    company: Company;
    subscription: Subscription;
  };

  // 🔹 Запросы
  export type UserListRequest = {
    page?: number;
    page_size?: number;
  };

  // 🔹 DTO для обновления — строго по тому, что разрешено отправлять
  export type UpdateUserRequest = Partial<
    Pick<
      User,
      | 'email'
      | 'phone_number'
      | 'first_name'
      | 'last_name'
      | 'gender'
      | 'telegram_id'
      | 'is_superuser'
      | 'is_staff'
      | 'is_verified'
      | 'is_boss'
      | 'country_id'
      | 'spoken_language_id'
      | 'currency_id'
    >
  >;

  // 🔹 Элемент списка (то, что приходит в results от /user)
  export type UserListItem = {
    id: number;
    email: string;
    sub_start_at: string; // ← есть в списке, но не в User!
    sub_end_at: string;   // ← аналогично
    company: Pick<Company, 'id' | 'inn' | 'name'>; // created_at, как правило, не возвращают
  };

  // 🔹 Ответ на /user (список)
  export type UserListResponse = {
    count: number;
    results: UserListItem[];
    num_pages: number;
  };

  // 🔹 Ответы на детализацию и обновление
  export type UserDetailResponse = User;
  export type UpdateUserResponse = User;

  // 🔹 Прочие ответы (если нужно)
  export type PermissionCheckResponse = {
    has_permission: boolean;
  };
}