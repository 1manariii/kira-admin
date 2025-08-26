import * as React from 'react';
import { PieChart } from '@mui/x-charts/PieChart';
import styles from './style.module.scss';

const TariffAndDurationSelection = () => {
    const popularTariffData = [
        { id: 0, value: 21, label: 'Индивидуальный', color: '#D6D6D6' },
        { id: 1, value: 75, label: 'Корпоративный', color: '#635EE7' },
        { id: 2, value: 1, label: 'Корпоративный поставщик', color: '#FFC107' },
        { id: 3, value: 1, label: 'Поставщик', color: '#28A745' },
        { id: 4, value: 2, label: 'Остальные', color: '#FFC107' },
    ];

    const paidDurationData = [
        { id: 0, value: 25, label: '1 месяц', color: '#D6D6D6' },
        { id: 1, value: 48, label: '3 месяца', color: '#635EE7' },
        { id: 2, value: 22, label: '6 месяцев', color: '#28A745' },
        { id: 3, value: 5, label: '1 год', color: '#FFC107' },
    ];

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h3 className={styles.title}>Выбор тарифа и срока</h3>
            </div>

            <div className={styles.chartContainer}>
                {/* Популярный тариф */}
                <div className={styles.chart}>
                    <PieChart
                        series={[
                            {
                                data: popularTariffData,
                                innerRadius: 92,
                                outerRadius: 110,
                                paddingAngle: 2,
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
                            className={styles.donutLabel}
                        >
                            ПОПУЛЯРНЫЙ
                        </text>
                        <text
                            x="50%"
                            y="58%"
                            textAnchor="middle"
                            dominantBaseline="middle"
                            className={styles.donutLabel}
                        >
                            ТАРИФ
                        </text>
                    </PieChart>

                    <div className={styles.legend}>
                        <div className={styles.legendItem}>
                            <div className={styles.legendColorBox} style={{ backgroundColor: '#D6D6D6' }}></div>
                            <span>Индивидуальный 21%</span>
                        </div>
                        <div className={styles.legendItem}>
                            <div className={styles.legendColorBox} style={{ backgroundColor: '#635EE7' }}></div>
                            <span>Корпоративный 75%</span>
                        </div>
                        <div className={styles.legendItem}>
                            <div className={styles.legendColorBox} style={{ backgroundColor: '#FFC107' }}></div>
                            <span>Корпоративный поставщик 1%</span>
                        </div>
                        <div className={styles.legendItem}>
                            <div className={styles.legendColorBox} style={{ backgroundColor: '#28A745' }}></div>
                            <span>Поставщик 1%</span>
                        </div>
                        <div className={styles.legendItem}>
                            <div className={styles.legendColorBox} style={{ backgroundColor: '#FFC107' }}></div>
                            <span>Остальные 2%</span>
                        </div>
                    </div>
                </div>

                {/* Оплаченный срок */}
                <div className={styles.chart}>
                    <PieChart
                        series={[
                            {
                                data: paidDurationData,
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
                            className={styles.donutLabel}
                        >
                            ОПЛАЧЕННЫЙ
                        </text>
                        <text
                            x="50%"
                            y="58%"
                            textAnchor="middle"
                            dominantBaseline="middle"
                            className={styles.donutLabel}
                        >
                            СРОК
                        </text>
                    </PieChart>

                    <div className={styles.legend}>
                        <div className={styles.legendItem}>
                            <div className={styles.legendColorBox} style={{ backgroundColor: '#D6D6D6' }}></div>
                            <span>1 месяц 25%</span>
                        </div>
                        <div className={styles.legendItem}>
                            <div className={styles.legendColorBox} style={{ backgroundColor: '#635EE7' }}></div>
                            <span>3 месяца 48%</span>
                        </div>
                        <div className={styles.legendItem}>
                            <div className={styles.legendColorBox} style={{ backgroundColor: '#28A745' }}></div>
                            <span>6 месяцев 22%</span>
                        </div>
                        <div className={styles.legendItem}>
                            <div className={styles.legendColorBox} style={{ backgroundColor: '#FFC107' }}></div>
                            <span>1 год 5%</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TariffAndDurationSelection;