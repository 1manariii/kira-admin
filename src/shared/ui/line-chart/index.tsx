import * as React from 'react';
import { LineChart } from '@mui/x-charts/LineChart';
import styles from './style.module.scss';
import { useReferralTurnover } from 'features/referral-stats/api';

const BasicLineChart = () => {
    const { data: turnoverData, isLoading } = useReferralTurnover('KIRA', undefined, undefined, '1 month', 7);

    // Функция для получения названия месяца
    const getMonthName = (isoDate: string): string => {
        const date = new Date(isoDate);
        const monthsRu = [
            'январь', 'февраль', 'март', 'апрель', 'май', 'июнь',
            'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь'
        ];
        return monthsRu[date.getMonth()];
    };

    // ✅ Преобразуем данные из API в формат для графика
    const chartData = React.useMemo(() => {
        if (!turnoverData || turnoverData.length === 0) return [];

        // Преобразуем каждый элемент: строку "amount" → число, и дату → название месяца
        return turnoverData.map(item => ({
            month: getMonthName(item.date),
            value: parseFloat(item.amount) / 1000, // переводим в тыс. ₽
        }));
    }, [turnoverData]);

    const months = chartData.map(item => item.month);
    const turnoverValues = chartData.map(item => item.value);
    if (isLoading) {
        return (
            <div className={styles.container}>
                <div className={styles.header}>
                    <h3 className={styles.title}>Динамика оборота</h3>
                </div>
                <div className={styles.chartContainer}>
                    <p style={{ textAlign: 'center', color: '#666', padding: '40px' }}>Загрузка данных...</p>
                </div>
            </div>
        );
    }

    if (chartData.length === 0) {
        return (
            <div className={styles.container}>
                <div className={styles.header}>
                    <h3 className={styles.title}>Динамика оборота</h3>
                </div>
                <div className={styles.chartContainer}>
                    <p style={{
                        textAlign: 'center',
                        padding: '40px',
                        color: '#888',
                        fontStyle: 'italic',
                        fontSize: '14px'
                    }}>
                        За выбранный период оборот пока равен 0 ₽. Первая сделка скоро будет!
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h3 className={styles.title}>Динамика оборота</h3>
            </div>

            <div className={styles.chartContainer}>
                <LineChart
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
                        label: 'Оборот, тыс. ₽',
                        min: 0,
                    }]}
                    series={[
                        {
                            label: 'оборот',
                            data: turnoverValues,
                            color: '#635EE7',
                            showMark: true,
                            curve: 'linear'
                        },
                    ]}
                    height={440}
                    margin={{ top: 20, right: 20, bottom: 40, left: 40 }}
                />
            </div>
        </div>
    );
};

export default BasicLineChart;