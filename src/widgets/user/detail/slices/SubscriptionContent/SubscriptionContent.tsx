import { FC, useState } from 'react';
import { Selector } from 'shared/ui'; // Убедитесь, что путь к вашему компоненту Selector правильный
import './SubscriptionContent.scss';

interface SubscriptionContentProps {
    initialBoughtDate: string;
    initialBoughtTime: string;
    initialExpiredDate: string;
    initialExpiredTime: string;
    initialTariff: string;
    tariffOptions: { value: string; label: string }[];
    onChange: (field: string, value: string) => void;
}

export const SubscriptionContent: FC<SubscriptionContentProps> = ({
    initialBoughtDate,
    initialBoughtTime,
    initialExpiredDate,
    initialExpiredTime,
    initialTariff,
    tariffOptions,
    onChange,
}) => {
    const [boughtDate, setBoughtDate] = useState(initialBoughtDate);
    const [boughtTime, setBoughtTime] = useState(initialBoughtTime);
    const [expiredDate, setExpiredDate] = useState(initialExpiredDate);
    const [expiredTime, setExpiredTime] = useState(initialExpiredTime);
    const [tariff, setTariff] = useState(initialTariff);

    const handleDateChange = (field: string, date: string) => {
        switch (field) {
            case 'boughtDate':
                setBoughtDate(date);
                onChange('boughtDate', date);
                break;
            case 'expiredDate':
                setExpiredDate(date);
                onChange('expiredDate', date);
                break;
        }
    };

    const handleTimeChange = (field: string, time: string) => {
        switch (field) {
            case 'boughtTime':
                setBoughtTime(time);
                onChange('boughtTime', time);
                break;
            case 'expiredTime':
                setExpiredTime(time);
                onChange('expiredTime', time);
                break;
        }
    };

    const handleTariffChange = (value: string) => {
        setTariff(value);
        onChange('tariff', value);
    };

    return (
        <div className='user-detail-landing__content-item'>
            <div className="subscription-content">
                <span className="subscription-content__title">
                    Подписка: Подписка 123@123.com на Корпоративный поставщик
                </span>

                <div className="subscription-content__field-group">
                    <span className="subscription-content__field-label">Куплено:</span>
                    <div className="subscription-content__datetime">
                        <input
                            type="date"
                            className="subscription-content__date-input"
                            value={boughtDate}
                            onChange={(e) => handleDateChange('boughtDate', e.target.value)}
                        />
                        <input
                            type="time"
                            className="subscription-content__time-input"
                            value={boughtTime}
                            onChange={(e) => handleTimeChange('boughtTime', e.target.value)}
                        />
                    </div>
                </div>

                <div className="subscription-content__field-group">
                    <span className="subscription-content__field-label">Заканчивается:</span>
                    <div className="subscription-content__datetime">
                        <input
                            type="date"
                            className="subscription-content__date-input"
                            value={expiredDate}
                            onChange={(e) => handleDateChange('expiredDate', e.target.value)}
                        />
                        <input
                            type="time"
                            className="subscription-content__time-input"
                            value={expiredTime}
                            onChange={(e) => handleTimeChange('expiredTime', e.target.value)}
                        />
                    </div>
                </div>

                <div className="subscription-content__field-group">
                    <span className="subscription-content__field-label">Тариф:</span>
                    <Selector
                        label='Выбранный тариф'
                        value={tariff}
                        onChange={handleTariffChange}
                        options={tariffOptions}
                    />
                </div>
            </div>
        </div>
    );
};