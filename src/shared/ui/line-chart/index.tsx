import * as React from 'react';
import { LineChart } from '@mui/x-charts/LineChart';
import styles from './style.module.scss';

const BasicLineChart = () => {
    // Данные для диаграммы
    const months = ['январь', 'март', 'май', 'июль', 'сентябрь', 'ноябрь'];
    const turnoverData = [0.1, 0.3, 0.8, 0.5, 0.3, 0.4];

    return (
        <div className={styles.container}>
            {/* Заголовок */}
            <div className={styles.header}>
                <h3 className={styles.title}>Динамика оборота</h3>
            </div>

            {/* Диаграмма */}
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
                    }]}
                    series={[
                        {
                            label: 'оборот',
                            data: turnoverData,
                            color: '#635EE7',
                            showMark: true,
                            curve: 'linear',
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