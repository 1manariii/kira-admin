import * as React from 'react';
import { LineChart } from '@mui/x-charts/LineChart';
import styles from './style.module.scss';
import { useReferralTurnover } from 'features/referral-stats/api';

const BasicLineChart = () => {
    const { data: turnoverData, isLoading } = useReferralTurnover('KIRA', undefined, undefined, '1 month', 7);

    const getMonthName = (isoDate: string): string => {
        const date = new Date(isoDate);
        const monthsRu = [
            'янв', 'фев', 'мар', 'апр', 'май', 'июн',
            'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'
        ];
        return monthsRu[date.getMonth()];
    };

    const chartData = React.useMemo(() => {
        if (!turnoverData || turnoverData.length === 0) return [];

        return turnoverData.map(item => ({
            month: getMonthName(item.date),
            value: parseFloat(item.amount) / 1000,
        }));
    }, [turnoverData]);

    const months = chartData.map(item => item.month);
    const turnoverValues = chartData.map(item => item.value);

    // Улучшенная функция для определения размеров с учетом всех брейкпоинтов
    const getChartSettings = React.useMemo(() => {
        if (typeof window === 'undefined') {
            return {
                height: 400,
                fontSize: 12,
                margin: { top: 20, right: 20, bottom: 40, left: 40 }
            };
        }

        const width = window.innerWidth;

        if (width < 360) {
            return {
                height: 220,
                fontSize: 9,
                margin: { top: 15, right: 15, bottom: 15, left: 15 }
            };
        }

        if (width < 480) {
            return {
                height: 260,
                fontSize: 10,
                margin: { top: 15, right: 15, bottom: 15, left: 15 }
            };
        }

        if (width < 600) {
            return {
                height: 300,
                fontSize: 11,
                margin: { top: 18, right: 18, bottom: 18, left: 18 }
            };
        }

        if (width < 768) {
            return {
                height: 340,
                fontSize: 11,
                margin: { top: 20, right: 20, bottom: 20, left: 20 }
            };
        }

        if (width < 1024) {
            return {
                height: 380,
                fontSize: 12,
                margin: { top: 18, right: 18, bottom: 18, left: 18 }
            };
        }

        return {
            height: 440,
            fontSize: 12,
            margin: { top: 20, right: 20, bottom: 20, left: 20 }
        };
    }, []);

    const { height, fontSize, margin } = getChartSettings;

    if (isLoading) {
        return (
            <div className={styles.container}>
                <div className={styles.header}>
                    <h3 className={styles.title}>Динамика оборота</h3>
                </div>
                <div className={styles.chartContainer}>
                    <p className={styles.loadingState}>Загрузка данных...</p>
                </div>
            </div>
        );
    }

    if (chartData.length === 0) {
        return (
            <div className={styles.container}>
                <div className={styles.header}>
                    <h3 className={styles.title}>Динамика оборота</h3>
                    <div className={styles.yearSelector}>
                        <select
                            value={2025}
                            className={styles.select}
                        >
                            <option key={2025} value={2025}>
                                2025
                            </option>
                        </select>
                    </div>
                </div>
                <div className={styles.chartContainer}>
                    <p className={`${styles.emptyState} ${styles.loadingState}`}>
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
                <div className={styles.yearSelector}>
                    <select
                        value={2025}
                        className={styles.select}
                    >
                        <option key={2025} value={2025}>
                            2025
                        </option>
                    </select>
                </div>
            </div>

            <div className={styles.chartContainer}>
                <LineChart
                    hideLegend={true}
                    xAxis={[{
                        data: months,
                        scaleType: 'band',
                        tickLabelStyle: {
                            fontSize: fontSize,
                            fill: '#666666',
                        },
                    }]}
                    yAxis={[{
                        tickLabelStyle: {
                            fontSize: fontSize,
                            fill: '#666666',
                        },
                        label: 'Оборот, тыс. ₽',
                        labelStyle: {
                            fontSize: fontSize,
                        },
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
                    sx={{
                        '& .MuiChartsWrapper-root': {
                            width: 'min-content !important'
                        },
                        // Дополнительные адаптивные стили
                        '& .MuiChartsAxis-tickLabel': {
                            fontSize: `${fontSize}px !important`,
                        },
                        '& .MuiChartsAxis-label': {
                            fontSize: `${fontSize}px !important`,
                        }
                    }}
                    className={styles.lineChart}
                    margin={margin}
                    height={height}
                />
            </div>
        </div>
    );
};

export default BasicLineChart;