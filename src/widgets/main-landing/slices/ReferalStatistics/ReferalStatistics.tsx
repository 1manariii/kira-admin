import { FC } from "react";
import './ReferalStatistics.scss';
import { useReferralSummary } from "features/referral-stats/api";
import { data } from "react-router";

const ReferalStatistics: FC = () => {
  const { data: summary, isLoading } = useReferralSummary();

  if (isLoading) {
    return (
      <div className="referal-statistics__wrapper">
        <div className="referal-statistics__content container">
          {/* Лоадер */}
          <div className="referal-statistics__item">Загрузка...</div>
          <div className="referal-statistics__item">Загрузка...</div>
          <div className="referal-statistics__item">Загрузка...</div>
          <div className="referal-statistics__item">Загрузка...</div>
          <div className="referal-statistics__item referal-statistics__item--wide">Загрузка...</div>
        </div>
      </div>
    );
  }

  if (!summary) {
    return (
      <div className="referal-statistics__wrapper">
        <div className="referal-statistics__content container">
          <div className="referal-statistics__item">Данные недоступны</div>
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
          Потенциальный доход в феврале
        </div>

        <div className="referal-statistics__item">
          <span>
            <strong>{summary.potential || 0}</strong> RUB
          </span>
          Конверсия
          {/* ⚠️ Замечание: в API это потенциал, а не процент. Если нужно показать % — используйте summary.conversion_percent + "%" */}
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