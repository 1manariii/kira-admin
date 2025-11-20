import { FC } from "react";
import './ReferalStatistics.scss';
import { useReferralSummary } from "features/referral-stats/api";
import { TariffHelp } from "widgets/user-profile/tarrifs/TariffHelp";

const ReferalStatistics: FC = () => {
  const { data: summary, isLoading } = useReferralSummary();

  if (isLoading) {
    return (
      <div className="referal-statistics__wrapper">
        <div className="referal-statistics__content container">
          {/* Адаптивный лоадер */}
          <div className="referal-statistics__item">
            <span>
              <strong>Загрузка...</strong>
            </span>
            Общий оборот
          </div>
          <div className="referal-statistics__item">
            <span>
              <strong>Загрузка...</strong>
            </span>
            Потенциальный доход
          </div>
          <div className="referal-statistics__item">
            <span>
              <strong>Загрузка...</strong>
            </span>
            Конверсия
          </div>
          <div className="referal-statistics__item">
            <span>
              <strong>Загрузка...</strong>
            </span>
            Баланс
          </div>
          <div className="referal-statistics__item referal-statistics__item--wide">
            <span>
              <strong>Загрузка...</strong>
            </span>
            Выведено
          </div>
        </div>
      </div>
    );
  }

  if (!summary) {
    return (
      <div className="referal-statistics__wrapper">
        <div className="referal-statistics__content container">
          <div className="referal-statistics__item referal-statistics__item--wide">
            <span>
              <strong>Данные недоступны</strong>
            </span>
            Обновите страницу или попробуйте позже
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="referal-statistics__wrapper">
      <div className="referal-statistics__content container">
        <div className="referal-statistics__item">
          <TariffHelp value={'Сумма сделок по всем клиентам, приглашенным по Вашей реферальной ссылке'} />
          <span>
            <strong>{summary.total_turnover || 0}</strong> RUB
          </span>
          <p>Общий оборот</p>
        </div>

        <div className="referal-statistics__item">
          <TariffHelp value={'Прогнозируемая сумма Вашего дохода'} />
          <span>
            <strong>{summary.potential || 0}</strong> RUB
          </span>
          <p>Потенциальный доход</p>
        </div>

        <div className="referal-statistics__item">
          <TariffHelp value={'Процент пользователей, которые выполнили целевое действие после перехода по Вашей реферальной ссылке'} />
          <span>
            <strong>{summary.conversion_percent || 0}%</strong>
          </span>
          <p>Конверсия</p>
        </div>

        <div className="referal-statistics__item">
          <TariffHelp value={'Сумма, доступная к выводу'} />
          <span>
            <strong>{summary.balance || 0}</strong> RUB
          </span>
          <p>Баланс</p>
        </div>

        <div className="referal-statistics__item referal-statistics__item--wide">
          <span>
            <strong>{summary.total_withdrawal || 0}</strong> RUB
          </span>
          <p>Выведено</p>
        </div>
      </div>
    </div>
  );
};

export default ReferalStatistics;