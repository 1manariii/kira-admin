import * as React from 'react';
import { BarChart } from '@mui/x-charts/BarChart';
import styles from './style.module.scss';

const BasicBarChart = () => {
    const [selectedYear, setSelectedYear] = React.useState(2024);

    const data = {
        2023: {
            январь: { доход: 1000, потенциальный_доход: 1200 },
            март: { доход: 1500, потенциальный_доход: 1800 },
            май: { доход: 800, потенциальный_доход: 900 },
            июль: { доход: 2000, потенциальный_доход: 2200 },
            сентябрь: { доход: 1800, потенциальный_доход: 2000 },
            ноябрь: { доход: 1200, потенциальный_доход: 1400 },
        },
        2024: {
            январь: { доход: 1100, потенциальный_доход: 1300 },
            март: { доход: 1600, потенциальный_доход: 1900 },
            май: { доход: 900, потенциальный_доход: 1000 },
            июль: { доход: 2100, потенциальный_доход: 2300 },
            сентябрь: { доход: 1900, потенциальный_доход: 2100 },
            ноябрь: { доход: 1300, потенциальный_доход: 1500 },
        },
        2025: {
            январь: { доход: 1200, потенциальный_доход: 1400 },
            март: { доход: 1700, потенциальный_доход: 2000 },
            май: { доход: 1000, потенциальный_доход: 1100 },
            июль: { доход: 2200, потенциальный_доход: 2400 },
            сентябрь: { доход: 2000, потенциальный_доход: 2200 },
            ноябрь: { доход: 1400, потенциальный_доход: 1600 },
        },
    };

    const months = ['январь', 'март', 'май', 'июль', 'сентябрь', 'ноябрь'];

    const selectedData = data[selectedYear as keyof typeof data];

    const series = [
        {
            label: 'доход',
            // @ts-ignore
            data: months.map(month => selectedData[month]?.доход || 0),
            color: '#635EE7',
        },
        {
            label: 'потенциальный доход',
            // @ts-ignore
            data: months.map(month => selectedData[month]?.потенциальный_доход || 0),
            color: '#C4C4FF',
        },
    ];

    // @ts-ignore
    const totalIncome = months.reduce((sum, month) => sum + (selectedData[month]?.доход || 0), 0);
    // @ts-ignore
    const totalPotentialIncome = months.reduce((sum, month) => sum + (selectedData[month]?.потенциальный_доход || 0), 0);
    const total = totalIncome + totalPotentialIncome;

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
                    }]}
                    series={series}
                    height={440}
                    margin={{ top: 20, right: 20, bottom: 40, left: 40 }}
                />
            </div>

            {/* Легенда и общая сумма */}
            <div className={styles.footer}>
                <div className={styles.legend}>
                    <div className={styles.legendItem}>
                        <div className={`${styles.legendColorBox} ${styles.incomeLegend}`}></div>
                        <span>доход</span>
                    </div>
                    <div className={styles.legendItem}>
                        <div className={`${styles.legendColorBox} ${styles.potentialIncomeLegend}`}></div>
                        <span>потенциальный доход</span>
                    </div>
                </div>
                <div className={styles.total}>
                    Всего: {total.toLocaleString('ru-RU')} RUB
                </div>
            </div>
        </div>
    );
};

export default BasicBarChart;