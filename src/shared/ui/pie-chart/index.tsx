import * as React from 'react';
import { PieChart } from '@mui/x-charts/PieChart';
import styles from './style.module.scss';
import { useReferralInvolvement } from 'features/referral-stats/api';

const BasicPieChart = () => {
    const { data: involvement, isLoading } = useReferralInvolvement();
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

    const pieData = React.useMemo(() => {
        if (!involvement) return [];

        return [
            {
                id: 0,
                value: involvement.demo_count || 0,
                label: isMobile ? 'демо' : 'демо',
                color: 'rgba(31, 189, 84, 1)',
            },
            {
                id: 1,
                value: involvement.ends_in_week_count || 0,
                label: isMobile ? 'заканчивают через неделю' : 'заканчивают через неделю',
                color: 'rgba(138, 125, 231, 1)',
            },
            {
                id: 2,
                value: involvement.paid_count || 0,
                label: isMobile ? 'оплачено' : 'оплачено',
                color: 'rgba(210, 206, 238, 1)',
            },
        ];
    }, [involvement, isMobile]);

    const totalUsers = involvement?.total_count || 0;

    // Адаптивные настройки для графика
    const getChartSettings = React.useMemo(() => {
        if (typeof window === 'undefined') {
            return {
                height: 300,
                innerRadius: 92,
                outerRadius: 110,
                fontSizeLarge: 44,
                fontSizeSmall: 12
            };
        }

        const width = window.innerWidth;
        
        if (width < 360) {
            return {
                height: 200,
                innerRadius: 60,
                outerRadius: 75,
                fontSizeLarge: 20,
                fontSizeSmall: 7
            };
        }
        
        if (width < 480) {
            return {
                height: 220,
                innerRadius: 70,
                outerRadius: 85,
                fontSizeLarge: 24,
                fontSizeSmall: 8
            };
        }
        
        if (width < 600) {
            return {
                height: 240,
                innerRadius: 75,
                outerRadius: 90,
                fontSizeLarge: 28,
                fontSizeSmall: 9
            };
        }
        
        if (width < 768) {
            return {
                height: 260,
                innerRadius: 80,
                outerRadius: 95,
                fontSizeLarge: 32,
                fontSizeSmall: 10
            };
        }
        
        if (width < 1024) {
            return {
                height: 280,
                innerRadius: 85,
                outerRadius: 100,
                fontSizeLarge: 38,
                fontSizeSmall: 11
            };
        }
        
        return {
            height: 300,
            innerRadius: 92,
            outerRadius: 110,
            fontSizeLarge: 44,
            fontSizeSmall: 12
        };
    }, []);

    const { height, innerRadius, outerRadius, fontSizeLarge, fontSizeSmall } = getChartSettings;

    if (isLoading) {
        return (
            <div className={styles.container}>
                <div className={styles.header}>
                    <h3 className={styles.title}>Вовлеченность клиентов</h3>
                </div>
                <div className={styles.chartContainer}>
                    <div className={styles.chart}>
                        <p className={styles.loadingState}>
                            Загрузка данных...
                        </p>
                    </div>
                </div>
                <div className={styles.legendList}>
                    <div className={styles.legend}>
                        <div className={styles.legendItem}>
                            <div className={styles.legendColorBox} style={{ backgroundColor: '#ccc' }}></div>
                            <span>Загрузка...</span>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // Если нет данных — показываем заглушку
    if (pieData.every(item => item.value === 0)) {
        return (
            <div className={styles.container}>
                <div className={styles.header}>
                    <h3 className={styles.title}>Вовлеченность клиентов</h3>
                </div>
                <div className={styles.chartContainer}>
                    <div className={styles.chart}>
                        <p className={`${styles.emptyState} ${styles.loadingState}`}>
                            Нет данных о новых пользователях
                        </p>
                    </div>
                </div>
                <div className={styles.legendList}>
                    <div className={styles.legend}>
                        <div className={styles.legendItem}>
                            <div className={styles.legendColorBox} style={{ backgroundColor: '#ccc' }}></div>
                            <span>Нет данных</span>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h3 className={styles.title}>Вовлеченность клиентов</h3>
            </div>

            <div className={styles.chartContainer}>
                <div className={styles.chart}>
                    <PieChart
                        series={[
                            {
                                data: pieData,
                                innerRadius: innerRadius,
                                outerRadius: outerRadius,
                                paddingAngle: 4,
                                cornerRadius: 0,
                                startAngle: 0,
                                endAngle: 360,
                                cx: '50%',
                                cy: '50%',
                            },
                        ]}
                        height={height}
                        margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
                        hideLegend={true}
                        sx={{
                            '& .MuiChartsWrapper-root': {
                                width: 'min-content !important'
                            }
                        }}
                    >
                        <text
                            x="50%"
                            y="50%"
                            textAnchor="middle"
                            dominantBaseline="middle"
                            className={styles.centerTextLarge}
                            style={{ fontSize: fontSizeLarge }}
                        >
                            {totalUsers}
                        </text>
                        <text
                            x="50%"
                            y="65%"
                            textAnchor="middle"
                            dominantBaseline="middle"
                            className={styles.centerTextSmall}
                            style={{ fontSize: fontSizeSmall }}
                        >
                            всего клиентов
                        </text>
                    </PieChart>
                </div>
            </div>

            <div className={styles.legendList}>
                <div className={styles.legend}>
                    {pieData.map((item) => (
                        <div key={item.id} className={styles.legendItem}>
                            <div
                                className={styles.legendColorBox}
                                style={{ backgroundColor: item.color }}
                            ></div>
                            <span>{item.label} - {item.value}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default BasicPieChart;