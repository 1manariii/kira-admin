import { FC } from "react";
import './ReferalStatistics.scss';
import { useReferralSummary } from "features/referral-stats/api";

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
          <span>
            <strong>{summary.total_turnover || 0}</strong> RUB
          </span>
          Общий оборот
        </div>

        <div className="referal-statistics__item">
          <span>
            <strong>{summary.potential || 0}</strong> RUB
          </span>
          Потенциальный доход
        </div>

        <div className="referal-statistics__item">
          <span>
            <strong>{summary.conversion_percent || 0}%</strong>
          </span>
          Конверсия
        </div>

        <div className="referal-statistics__item">
          <span>
            <strong>{summary.balance || 0}</strong> RUB
          </span>
          Баланс
        </div>

        <div className="referal-statistics__item referal-statistics__item--wide">
          <span>
            <strong>{summary.total_withdrawal || 0}</strong> RUB
          </span>
          Выведено
        </div>
      </div>
    </div>
  );
};

export default ReferalStatistics;