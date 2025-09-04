import { FC } from "react";
import './ReferalStatistics.scss';

const ReferalStatistics: FC = () => {
    return (
        <div className="referal-statistics__wrapper container">
            <div className="referal-statistics__content">
                <div className="referal-statistics__item">
                    <span>
                        <strong>156 339</strong> RUB
                    </span>
                    Общий оборот
                </div>
                <div className="referal-statistics__item">
                    <span>
                        <strong>10 658</strong> RUB
                    </span>
                    Потенциальный доход в феврале
                </div>
                <div className="referal-statistics__item">
                    <span>
                        <strong>10 658</strong> RUB
                    </span>
                    Конверсия
                </div>
                <div className="referal-statistics__item">
                    <span>
                        <strong>18 575</strong> RUB
                    </span>
                    Баланс
                </div>
                <div className="referal-statistics__item referal-statistics__item--wide">
                    <span>
                        <strong>137 764</strong> RUB
                    </span>
                    Выведено
                </div>
            </div>
        </div>
    )
}

export default ReferalStatistics;