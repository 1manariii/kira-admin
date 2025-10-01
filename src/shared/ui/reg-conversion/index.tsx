import * as React from 'react';
import { BarChart } from '@mui/x-charts/BarChart';
import styles from './style.module.scss';
import { useReferralConversionRate } from 'features/referral-stats/api';

const RegistrationConversion = () => {
    const last6Months = React.useMemo(() => {
        const now = new Date();
        const months = [];
        for (let i = 5; i >= 0; i--) {
            const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
            months.push(d);
        }
        return months;
    }, []);

    // Форматируем для отображения: "сентябрь", "октябрь" и т.д.
    const monthLabels = React.useMemo(() => {
        const ruMonths = [
            'январь', 'февраль', 'март', 'апрель', 'май', 'июнь',
            'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь'
        ];
        return last6Months.map(d => ruMonths[d.getMonth()]);
    }, [last6Months]);

    // Диапазон дат для API: с первого дня 6 месяцев назад по сегодня
    const startDate = last6Months[0]; // самый ранний месяц
    const endDate = new Date();       // сегодня

    const { data: conversionRateData, isLoading } = useReferralConversionRate(
        startDate.toISOString().split('T')[0], // YYYY-MM-DD
        endDate.toISOString().split('T')[0],
        '1 month',
        6 // ожидаем 6 записей
    );

    // Преобразуем данные в массив для графика (по порядку last6Months)
    const registrationData = React.useMemo(() => {
        if (!conversionRateData || conversionRateData.length === 0) {
            return Array(6).fill(0);
        }

        // Создаём мапу: "YYYY-MM" → count
        const dataMap = new Map<string, number>();
        conversionRateData.forEach(item => {
            const key = item.date.substring(0, 7); // "2024-09"
            dataMap.set(key, item.count);
        });

        // Генерируем значения в порядке last6Months
        return last6Months.map(date => {
            const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
            return dataMap.get(key) || 0;
        });
    }, [conversionRateData, last6Months]);

    const totalRegistrations = registrationData.reduce((sum, val) => sum + val, 0);

    if (isLoading) {
        return (
            <div className={styles.container}>
                <div className={styles.header}>
                    <h3 className={styles.title}>Конверсия по количеству регистраций</h3>
                    <div className={styles.yearSelector}>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className={styles.yearIcon}>
                            <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14zm-2-7l-5 5-5-5" />
                        </svg>
                        <select
                            value={2025}
                            className={styles.select}
                            disabled
                        >
                            <option key={2025} value={2025}>
                                2025
                            </option>
                        </select>
                    </div>
                </div>
                <div className={styles.chartContainer}>
                    <p style={{ textAlign: 'center', padding: '60px', color: '#666' }}>
                        Загрузка данных...
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.container}>
            {/* Заголовок */}
            <div className={styles.header}>
                <h3 className={styles.title}>Конверсия по количеству регистраций</h3>
                <div className={styles.yearSelector}>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className={styles.yearIcon}>
                        <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14zm-2-7l-5 5-5-5" />
                    </svg>
                    <select
                        value={2025}
                        className={styles.select}
                        disabled
                    >
                        <option key={2025} value={2025}>
                            2025
                        </option>
                    </select>
                </div>
            </div>

            {/* Диаграмма */}
            <div className={styles.chartContainer}>
                <BarChart
                    hideLegend={true}
                    height={400}
                    xAxis={[{
                        data: monthLabels,
                        scaleType: 'band',
                        tickLabelStyle: {
                            fontSize: 12,
                            fill: '#666666',
                        },
                    }]}
                    yAxis={[{
                        tickLabelStyle: {
                            fontSize: 12,
                            fill: '#666666',
                        },
                    }]}
                    series={[
                        {
                            data: registrationData,
                            label: 'регистрации',
                            color: '#635EE7',
                        },
                    ]}
                    margin={{ top: 20, right: 20, bottom: 40, left: 40 }}
                />

                {/* Общее количество регистраций */}
                <div className={styles.totalRegistrations}>
                    Всего регистраций: <strong>{totalRegistrations}</strong>
                </div>
            </div>
        </div>
    );
};

export default RegistrationConversion;