import * as React from 'react';
import { BarChart } from '@mui/x-charts/BarChart';
import styles from './style.module.scss';
import { useReferralAvgReceipt } from 'features/referral-stats/api';

// Функция для получения сокращенного названия месяца для мобильных
const getMonthName = (isoDate: string, isMobile: boolean): string => {
    const date = new Date(isoDate);
    const monthsRu = isMobile ? [
        'янв', 'фев', 'мар', 'апр', 'май', 'июн',
        'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'
    ] : [
        'январь', 'февраль', 'март', 'апрель', 'май', 'июнь',
        'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь'
    ];
    return monthsRu[date.getMonth()];
};

const BasicBarChart = () => {
    const [selectedYear, setSelectedYear] = React.useState(2024);
    const [isMobile, setIsMobile] = React.useState(false);

    // Определяем тип устройства
    React.useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };
        
        checkMobile();
        window.addEventListener('resize', checkMobile);
        
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    // Запрашиваем среднюю стоимость чека за 6 месяцев текущего года
    const { data: avgReceiptData, isLoading } = useReferralAvgReceipt(
        'KIRA',
        undefined,
        undefined,
        '1 month',
        6
    );

    // Преобразуем данные API в массив месяцев и значений
    const chartData = React.useMemo(() => {
        if (!avgReceiptData || avgReceiptData.length === 0) return [];

        return avgReceiptData.map(item => ({
            month: getMonthName(item.date, isMobile),
            value: parseFloat(item.amount),
        }));
    }, [avgReceiptData, isMobile]);

    // Сортируем по порядку месяцев
    const monthsOrder = isMobile ? [
        'янв', 'фев', 'мар', 'апр', 'май', 'июн',
        'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'
    ] : [
        'январь', 'февраль', 'март', 'апрель', 'май', 'июнь',
        'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь'
    ];

    const sortedData = [...chartData].sort((a, b) =>
        monthsOrder.indexOf(a.month) - monthsOrder.indexOf(b.month)
    );

    const months = sortedData.map(item => item.month);
    const avgReceiptValues = sortedData.map(item => item.value);

    // Вычисляем общую сумму всех средних чеков
    const totalAvgReceipt = sortedData.reduce((sum, item) => sum + item.value, 0);

    // Адаптивные настройки для графика
    const getChartSettings = React.useMemo(() => {
        if (typeof window === 'undefined') {
            return {
                height: 440,
                fontSize: 12,
                margin: { top: 20, right: 20, bottom: 40, left: 40 }
            };
        }

        const width = window.innerWidth;
        
        if (width < 360) {
            return {
                height: 220,
                fontSize: 9,
                margin: { top: 15, right: 5, bottom: 30, left: 35 }
            };
        }
        
        if (width < 480) {
            return {
                height: 260,
                fontSize: 10,
                margin: { top: 15, right: 8, bottom: 35, left: 38 }
            };
        }
        
        if (width < 600) {
            return {
                height: 300,
                fontSize: 11,
                margin: { top: 18, right: 12, bottom: 38, left: 40 }
            };
        }
        
        if (width < 768) {
            return {
                height: 340,
                fontSize: 11,
                margin: { top: 20, right: 15, bottom: 40, left: 42 }
            };
        }
        
        if (width < 1024) {
            return {
                height: 380,
                fontSize: 12,
                margin: { top: 20, right: 18, bottom: 40, left: 45 }
            };
        }
        
        return {
            height: 440,
            fontSize: 12,
            margin: { top: 20, right: 20, bottom: 40, left: 50 }
        };
    }, []);

    const { height, fontSize, margin } = getChartSettings;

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
                        <option value={2025}>2025</option>
                    </select>
                </div>

                <div className={styles.chartContainer}>
                    <p className={styles.loadingState}>Загрузка данных...</p>
                </div>
            </div>
        );
    }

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
                        <option value={2025}>2025</option>
                    </select>
                </div>

                <div className={styles.chartContainer}>
                    <p className={`${styles.emptyState} ${styles.loadingState}`}>
                        Нет данных за выбранный период
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h3 className={styles.title}>Средняя стоимость чека</h3>
                <select
                    value={selectedYear}
                    onChange={(e) => setSelectedYear(Number(e.target.value))}
                    className={styles.yearSelector}
                >
                    <option value={2025}>2025</option>
                </select>
            </div>

            <div className={styles.chartContainer}>
                <BarChart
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
                        label: 'Стоимость, ₽',
                        labelStyle: {
                            fontSize: fontSize,
                        },
                        min: 0,
                    }]}
                    series={[
                        {
                            label: 'средняя стоимость чека',
                            data: avgReceiptValues,
                            color: '#635EE7',
                        },
                    ]}
                    sx={{
                        '& .MuiChartsWrapper-root': {
                            width: 'min-content !important'
                        },
                        '& .MuiChartsAxis-tickLabel': {
                            fontSize: `${fontSize}px !important`,
                        },
                        '& .MuiChartsAxis-label': {
                            fontSize: `${fontSize}px !important`,
                        }
                    }}
                    height={height}
                    margin={margin}
                    className={styles.chartWrapper}
                />
            </div>

            <div className={styles.footer}>
                <div className={styles.legend}>
                    <div className={styles.legendItem}>
                        <div className={`${styles.legendColorBox} ${styles.incomeLegend}`}></div>
                        <span>средняя стоимость чека</span>
                    </div>
                </div>
                <div className={styles.total}>
                    Среднее за период: {months.length > 0 ? (totalAvgReceipt / months.length).toLocaleString('ru-RU', { 
                        maximumFractionDigits: 2 
                    }) : '0'} ₽
                </div>
            </div>
        </div>
    );
};

export default BasicBarChart;