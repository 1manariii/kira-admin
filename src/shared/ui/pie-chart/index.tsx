import * as React from 'react';
import { PieChart } from '@mui/x-charts/PieChart';
import styles from './style.module.scss';

const BasicPieChart = () => {
    // Данные для диаграммы
    const activeClientsData = [
        { id: 0, value: 45, label: 'оплаченная подписка', color: 'rgba(31, 189, 84, 1)' },
        { id: 1, value: 78, label: 'тестовый период', color: 'rgba(138, 125, 231, 1)' },
        { id: 2, value: 12, label: 'истекающая подписка', color: 'rgba(210, 206, 238, 1)' },
    ];

    const totalClientsData = [
        { id: 0, value: 100, label: 'повторно продлили подписку', color: 'rgba(31, 189, 84, 1)' },
    ];

    return (
        <div className={styles.container}>
            {/* Заголовок */}
            <div className={styles.header}>
                <h3 className={styles.title}>Вовлеченность клиентов</h3>
            </div>

            {/* Диаграммы */}
            <div className={styles.chartContainer}>
                {/* Первый график: Активные клиенты */}
                <div className={styles.chart}>
                    <PieChart
                        series={[
                            {
                                data: activeClientsData,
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
                            135
                        </text>
                        <text
                            x="50%"
                            y="65%"
                            textAnchor="middle"
                            dominantBaseline="middle"
                            className={styles.centerTextSmall}
                        >
                            активных
                        </text>
                        <text
                            x="50%"
                            y="73%"
                            textAnchor="middle"
                            dominantBaseline="middle"
                            className={styles.centerTextSmall}
                        >
                            клиентов
                        </text>
                    </PieChart>
                </div>

                {/* Второй график: Клиенты */}
                <div className={styles.chart}>
                    <PieChart
                        height={300}
                        series={[
                            {
                                data: totalClientsData,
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
                            100%
                        </text>
                        <text
                            x="50%"
                            y="65%"
                            textAnchor="middle"
                            dominantBaseline="middle"
                            className={styles.centerTextSmall}
                        >
                            клиенты
                        </text>
                    </PieChart>
                </div>
            </div>

            {/* Легенда */}
            <div className={styles.legendList}>
                <div className={styles.legend}>
                    {activeClientsData.map((item) => (
                        <div key={item.id} className={styles.legendItem}>
                            <div
                                className={styles.legendColorBox}
                                style={{ backgroundColor: item.color }}
                            ></div>
                            <span>{item.value} {item.label}</span>
                        </div>
                    ))}
                </div>
                <div className={styles.legend}>
                    {totalClientsData.map((item) => (
                        <div key={item.id} className={styles.legendItem}>
                            <div
                                className={styles.legendColorBox}
                                style={{ backgroundColor: item.color }}
                            ></div>
                            <span>{item.label}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default BasicPieChart;