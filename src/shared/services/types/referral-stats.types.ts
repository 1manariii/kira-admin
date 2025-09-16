import { TCommon } from './common.types';

export namespace TReferralStats {
	// 👇 Уточнение: TCommon.Paginate предполагает { page: number; page_size: number }
	export type ReferralFilter = TCommon.Paginate & {
		service?: string;           // KIRA, DOSIE, VPN
		start_date?: string | null;
		end_date?: string | null;
	};

	// 🔁 Общий тип для всех "статистик по датам" — используется в turnover, avg_receipt, conversion_rate
	export type ByDate = {
		data: string;               // ISO-дата
		count: number | string;     // Может быть числом или строкой (в зависимости от API)
	};

	// 📊 Общая статистика по рефералам — без дат, просто метрики
	export interface Summary {
		total_turnover: string;           // Общий оборот
		potential: string;                // Потенциальный оборот
		conversion_percent: string;       // Процент конверсии
		balance: string;                  // Баланс реферала
		total_withdrawal: string;         // Всего выведено
	}

	// 📈 Статистика оборота (turnover) → теперь на основе ByDate
	export type Turnover = ByDate;

	// 💰 Средняя стоимость чека (avg_receipt) → тоже ByDate
	export type AvgReceipt = ByDate;

	// 📌 Статистика вовлечённости — не по датам, а агрегированная
	export interface Involvement {
		total_count: number;              // Всего пользователей
		week_in_week_count: number;       // Новых за неделю
		day_count: number;                // Новых за день
		month_count: number;              // Новых за месяц
	}

	// 🔄 Конверсия регистрации — теперь по датам (ByDate)
	export type ConversionRate = ByDate;

	// 💳 Статистика по тарифам — агрегированная, не временная
	export interface Tariff {
		individual_count: number;         // Индивидуальные
		corporate_count: number;          // Корпоративные
		supplier_count: number;           // Поставщики
		mother_tariff_count: number;      // Материнский тариф
		one_month_count: number;          // 1 месяц
		three_month_count: number;        // 3 месяца
		six_month_count: number;          // 6 месяцев
		twelve_month_count: number;       // 12 месяцев
	}

	// 📜 История начислений — теперь через Source (как в новой структуре)
	export interface AccrualHistoryItem {
		user_id: number;
		result: string;                   // "success", "failed"
		first_name: string;
		last_name: string;
		company_name: string;
		order_amount: string;             // Сумма заказа
		referral_fee: string;             // Реферальный доход
		created_at: string;               // Дата создания в ISO
	}

	export interface AccrualHistorySource {
		source: {
			id: number;
			url: string;
			frozen: boolean;
		};
		events: ByDate[];                 // История начислений по датам
	}

	export interface AccrualHistoryResponse {
		count: number;                    // Общее количество записей
		results: AccrualHistoryItem[];    // Список событий
		next_page: number | null;         // Следующая страница
	}
}