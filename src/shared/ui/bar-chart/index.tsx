import * as React from 'react';
import { BarChart } from '@mui/x-charts/BarChart';
import styles from './style.module.scss';
import { useReferralAvgReceipt } from 'features/referral-stats/api';

// Функция для получения названия месяца по дате в формате ISO
const getMonthName = (isoDate: string): string => {
    const date = new Date(isoDate);
    const monthsRu = [
        'январь', 'февраль', 'март', 'апрель', 'май', 'июнь',
        'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь'
    ];
    return monthsRu[date.getMonth()];
};

const BasicBarChart = () => {
    const [selectedYear, setSelectedYear] = React.useState(2024);

    // 🟩 Запрашиваем среднюю стоимость чека за 6 месяцев текущего года
    const { data: avgReceiptData, isLoading } = useReferralAvgReceipt(
        'KIRA', // замените на нужный сервис: KIRA, DOSIE, VPN
        undefined,
        undefined,
        '1 month',
        6
    );

    // Преобразуем данные API в массив месяцев и значений
    const chartData = React.useMemo(() => {
        // @ts-ignore
        if (!avgReceiptData || avgReceiptData.length === 0) return [];

        // @ts-ignore
        return avgReceiptData.map(item => ({
            month: getMonthName(item.date),
            value: parseFloat(item.amount),
        }));
    }, [avgReceiptData]);

    // Сортируем по порядку месяцев (если данные пришли не по порядку)
    const monthsOrder = [
        'январь', 'февраль', 'март', 'апрель', 'май', 'июнь',
        'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь'
    ];

    const sortedData = [...chartData].sort((a, b) =>
        monthsOrder.indexOf(a.month) - monthsOrder.indexOf(b.month)
    );

    const months = sortedData.map(item => item.month);
    const avgReceiptValues = sortedData.map(item => item.value);

    // Вычисляем общую сумму всех средних чеков (не очень логично, но можно показать)
    const totalAvgReceipt = sortedData.reduce((sum, item) => sum + item.value, 0);

    if (isLoading) {
        return (
            <div className={styles.container}>
                <div className={styles.header}>
                    <h3 className={styles.title}>Средняя стоимость чека</h3>
                    <select
                        value={selectedYear}
                        onChange={(e) => setSelectedYear(Number(e.target.value))}
                        className={styles.yearSelector}
                    >
                        <option value={2023}>2023</option>
                        <option value={2024}>2024</option>
                        <option value={2025}>2025</option>
                    </select>
                </div>

                <div className={styles.chartContainer}>
                    <p style={{ textAlign: 'center', color: '#666', padding: '40px' }}>Загрузка данных...</p>
                </div>
            </div>
        );
    }
    // @ts-ignore
    if (avgReceiptData?.length === 0) {
        return (
            <div className={styles.container}>
                <div className={styles.header}>
                    <h3 className={styles.title}>Средняя стоимость чека</h3>
                    <select
                        value={selectedYear}
                        onChange={(e) => setSelectedYear(Number(e.target.value))}
                        className={styles.yearSelector}
                    >
                        <option value={2023}>2023</option>
                        <option value={2024}>2024</option>
                        <option value={2025}>2025</option>
                    </select>
                </div>

                <div className={styles.chartContainer}>
                    <p style={{ textAlign: 'center', padding: '40px', color: '#888' }}>
                        Нет данных за выбранный период
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.container}>
            {/* Заголовок с фильтром года */}
            <div className={styles.header}>
                <h3 className={styles.title}>Средняя стоимость чека</h3>
                <select
                    value={selectedYear}
                    onChange={(e) => setSelectedYear(Number(e.target.value))}
                    className={styles.yearSelector}
                >
                    <option value={2023}>2023</option>
                    <option value={2024}>2024</option>
                    <option value={2025}>2025</option>
                </select>
            </div>

            {/* Диаграмма */}
            <div className={styles.chartContainer}>
                <BarChart
                    hideLegend={true}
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
                        label: 'Стоимость, ₽',
                        min: 0,
                    }]}
                    series={[
                        {
                            label: 'средняя стоимость чека',
                            data: avgReceiptValues,
                            color: '#635EE7',
                        },
                    ]}
                    height={440}
                    margin={{ top: 20, right: 20, bottom: 40, left: 40 }}
                />
            </div>

            {/* Легенда и общая сумма */}
            <div className={styles.footer}>
                <div className={styles.legend}>
                    <div className={styles.legendItem}>
                        <div className={`${styles.legendColorBox} ${styles.incomeLegend}`}></div>
                        <span>средняя стоимость чека</span>
                    </div>
                </div>
                <div className={styles.total}>
                    Среднее за период: {totalAvgReceipt / months.length > 0 ? (totalAvgReceipt / months.length).toLocaleString('ru-RU') : '0'} ₽
                </div>
            </div>
        </div>
    );
};

export default BasicBarChart;