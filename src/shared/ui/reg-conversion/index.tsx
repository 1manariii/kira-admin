import * as React from 'react';
import { BarChart } from '@mui/x-charts/BarChart';
import styles from './style.module.scss';
import { useReferralConversionRate } from 'features/referral-stats/api';

const RegistrationConversion = () => {
    // Список месяцев, которые мы отображаем (как в вашем макете)
    const months = ['январь', 'март', 'май', 'июль', 'сентябрь', 'ноябрь'];

    // Доступные года для выбора
    const years = [2022, 2023, 2024];
    const [selectedYear, setSelectedYear] = React.useState(2024);

    // 🟩 Запрашиваем данные конверсии за выбранный год
    const startDate = `${selectedYear}-01-01`;
    const endDate = `${selectedYear}-12-31`;

    const { data: conversionRateData, isLoading } = useReferralConversionRate(
        startDate,
        endDate,
        '1 month',
        6 // Ожидаем 6 точек — по одному на каждый месяц
    );

    // Функция для получения названия месяца по дате
    const getMonthName = (isoDate: string): string => {
        const date = new Date(isoDate);
        const monthsRu = [
            'январь', 'февраль', 'март', 'апрель', 'май', 'июнь',
            'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь'
        ];
        return monthsRu[date.getMonth()];
    };

    // 💡 Преобразуем сырые данные API в массив значений для наших 6 месяцев
    const registrationData = React.useMemo(() => {
        if (!conversionRateData || conversionRateData.length === 0) {
            return Array(6).fill(0); // Заполняем нулями, если данных нет
        }

        // Создаём карту: месяц → количество
        const monthMap = new Map<string, number>();
        conversionRateData.forEach(item => {
            const month = getMonthName(item.date);
            if (months.includes(month)) {
                monthMap.set(month, (monthMap.get(month) || 0) + item.count);
            }
        });

        // Возвращаем массив в строгом порядке месяцев
        return months.map(month => monthMap.get(month) || 0);
    }, [conversionRateData]);

    // Общее количество регистраций
    const totalRegistrations = registrationData.reduce((sum, value) => sum + value, 0);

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
                            value={selectedYear}
                            onChange={(e) => setSelectedYear(Number(e.target.value))}
                            className={styles.select}
                            disabled
                        >
                            {years.map(year => (
                                <option key={year} value={year}>
                                    {year}
                                </option>
                            ))}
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
                        value={selectedYear}
                        onChange={(e) => setSelectedYear(Number(e.target.value))}
                        className={styles.select}
                    >
                        {years.map(year => (
                            <option key={year} value={year}>
                                {year}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Диаграмма */}
            <div className={styles.chartContainer}>
                <BarChart
                    hideLegend={true}
                    height={400}
                    xAxis={[{
                        data: months,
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