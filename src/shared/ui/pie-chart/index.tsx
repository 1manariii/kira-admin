import * as React from 'react';
import { PieChart } from '@mui/x-charts/PieChart';
import styles from './style.module.scss';
import { useReferralInvolvement } from 'features/referral-stats/api';

const BasicPieChart = () => {
    const {  data: involvement, isLoading } = useReferralInvolvement();

    // Формируем данные для диаграммы на основе реальных данных из API
    const pieData = React.useMemo(() => {
        if (!involvement) return [];

        return [
            {
                id: 0,
                value: involvement.day_count || 0,
                label: 'новых за день',
                color: 'rgba(31, 189, 84, 1)', // зеленый
            },
            {
                id: 1,
                value: involvement.week_in_week_count || 0,
                label: 'новых за неделю',
                color: 'rgba(138, 125, 231, 1)', // фиолетовый
            },
            {
                id: 2,
                value: involvement.month_count || 0,
                label: 'новых за месяц',
                color: 'rgba(210, 206, 238, 1)', // светло-фиолетовый
            },
        ];
    }, [involvement]);

    const totalUsers = involvement?.total_count || 0;

    if (isLoading) {
        return (
            <div className={styles.container}>
                <div className={styles.header}>
                    <h3 className={styles.title}>Вовлеченность клиентов</h3>
                </div>
                <div className={styles.chartContainer}>
                    <div className={styles.chart}>
                        <p style={{ textAlign: 'center', padding: '60px', color: '#666' }}>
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
                        <p style={{ textAlign: 'center', padding: '60px', color: '#888' }}>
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
            {/* Заголовок */}
            <div className={styles.header}>
                <h3 className={styles.title}>Вовлеченность клиентов</h3>
            </div>

            {/* Диаграмма */}
            <div className={styles.chartContainer}>
                <div className={styles.chart}>
                    <PieChart
                        series={[
                            {
                                data: pieData,
                                innerRadius: 92,
                                outerRadius: 110,
                                paddingAngle: 4,
                                cornerRadius: 0,
                                startAngle: 0,
                                endAngle: 360,
                                cx: '50%',
                                cy: '50%',
                            },
                        ]}
                        height={300}
                        margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
                        hideLegend={true}
                    >
                        <text
                            x="50%"
                            y="50%"
                            textAnchor="middle"
                            dominantBaseline="middle"
                            className={styles.centerTextLarge}
                        >
                            {totalUsers}
                        </text>
                        <text
                            x="50%"
                            y="65%"
                            textAnchor="middle"
                            dominantBaseline="middle"
                            className={styles.centerTextSmall}
                        >
                            всего клиентов
                        </text>
                    </PieChart>
                </div>
            </div>

            {/* Легенда */}
            <div className={styles.legendList}>
                <div className={styles.legend}>
                    {pieData.map((item) => (
                        <div key={item.id} className={styles.legendItem}>
                            <div
                                className={styles.legendColorBox}
                                style={{ backgroundColor: item.color }}
                            ></div>
                            <span>{item.value} {item.label}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default BasicPieChart;