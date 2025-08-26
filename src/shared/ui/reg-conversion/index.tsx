import * as React from 'react';
import { BarChart } from '@mui/x-charts/BarChart';
import styles from './style.module.scss';

const RegistrationConversion = () => {
    // Данные для разных лет
    const dataByYear = {
        2022: [0, 0, 0, 1, 6, 8],
        2023: [0, 0, 0, 2, 7, 9],
        2024: [0, 0, 0, 1, 6, 8],
    };

    // Список доступных лет
    const years = Object.keys(dataByYear).map(year => parseInt(year));

    // Состояние для выбранного года
    const [selectedYear, setSelectedYear] = React.useState(2024);

    // Данные для текущего года
    const registrationData = dataByYear[selectedYear as keyof typeof dataByYear];

    // Общее количество регистраций
    const totalRegistrations = registrationData.reduce((sum, value) => sum + value, 0);

    return (
        <div className={styles.container}>
            {/* Заголовок */}
            <div className={styles.header}>
                <h3 className={styles.title}>Конверсия по количеству регистраций</h3>
                <div className={styles.yearSelector}>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className={styles.yearIcon}>
                        <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14zm-2-7l-5 5-5-5" />
                    </svg>
                    <select
                        value={selectedYear}
                        onChange={(e) => setSelectedYear(Number(e.target.value))}
                        className={styles.select}
                    >
                        {years.map(year => (
                            <option key={year} value={year}>
                                {year}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Диаграмма */}
            <div className={styles.chartContainer}>
                <BarChart
                    hideLegend={true}
                    height={400}
                    xAxis={[{
                        data: ['январь', 'март', 'май', 'июль', 'сентябрь', 'ноябрь'],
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
                            data: registrationData,
                            label: 'регистрации',
                            color: '#635EE7',
                        },
                    ]}
                    margin={{ top: 20, right: 20, bottom: 40, left: 40 }}
                />

                {/* Общее количество регистраций */}
                <div className={styles.totalRegistrations}>
                    Всего регистраций: <strong>{totalRegistrations}</strong>
                </div>
            </div>
        </div>
    );
};

export default RegistrationConversion;