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

    // Форматируем для отображения с учетом адаптива
    const monthLabels = React.useMemo(() => {
        const ruMonths = isMobile ? [
            'янв', 'фев', 'мар', 'апр', 'май', 'июн',
            'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'
        ] : [
            'январь', 'февраль', 'март', 'апрель', 'май', 'июнь',
            'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь'
        ];
        return last6Months.map(d => ruMonths[d.getMonth()]);
    }, [last6Months, isMobile]);

    // Диапазон дат для API
    const startDate = last6Months[0];
    const endDate = new Date();

    const { data: conversionRateData, isLoading } = useReferralConversionRate(
        startDate.toISOString().split('T')[0],
        endDate.toISOString().split('T')[0],
        '1 month',
        6
    );

    // Преобразуем данные в массив для графика
    const registrationData = React.useMemo(() => {
        if (!conversionRateData || conversionRateData.length === 0) {
            return Array(6).fill(0);
        }

        const dataMap = new Map<string, number>();
        conversionRateData.forEach(item => {
            const key = item.date.substring(0, 7);
            dataMap.set(key, item.count);
        });

        return last6Months.map(date => {
            const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
            return dataMap.get(key) || 0;
        });
    }, [conversionRateData, last6Months]);

    const totalRegistrations = registrationData.reduce((sum, val) => sum + val, 0);

    // Адаптивные настройки для графика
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
            height: 400,
            fontSize: 12,
            margin: { top: 20, right: 20, bottom: 40, left: 50 }
        };
    }, []);

    const { height, fontSize, margin } = getChartSettings;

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
                    <p className={styles.loadingState}>
                        Загрузка данных...
                    </p>
                </div>
            </div>
        );
    }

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
                <BarChart
                    hideLegend={true}
                    height={height}
                    xAxis={[{
                        data: monthLabels,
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
                        label: 'Количество регистраций',
                        labelStyle: {
                            fontSize: fontSize,
                        },
                    }]}
                    series={[
                        {
                            data: registrationData,
                            label: 'регистрации',
                            color: '#635EE7',
                        },
                    ]}
                    margin={margin}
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
                    className={styles.chartWrapper}
                />

                <div className={styles.totalRegistrations}>
                    Всего регистраций: <strong>{totalRegistrations.toLocaleString('ru-RU')}</strong>
                </div>
            </div>
        </div>
    );
};

export default RegistrationConversion;