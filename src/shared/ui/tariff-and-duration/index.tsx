import * as React from 'react';
import { PieChart } from '@mui/x-charts/PieChart';
import styles from './style.module.scss';
import { useReferralTariff } from 'features/referral-stats/api';

const TariffAndDurationSelection = () => {
    // 🟩 Запрашиваем данные тарифов для сервиса KIRA (можно сделать пропсом)
    const {  data: tariffData, isLoading } = useReferralTariff('KIRA');

    if (isLoading) {
        return (
            <div className={styles.container}>
                <div className={styles.header}>
                    <h3 className={styles.title}>Выбор тарифа и срока</h3>
                </div>
                <div className={styles.chartContainer}>
                    <div className={styles.chart}>
                        <p style={{ textAlign: 'center', padding: '60px', color: '#666' }}>
                            Загрузка данных...
                        </p>
                    </div>
                    <div className={styles.chart}>
                        <p style={{ textAlign: 'center', padding: '60px', color: '#666' }}>
                            Загрузка данных...
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    if (!tariffData) {
        return (
            <div className={styles.container}>
                <div className={styles.header}>
                    <h3 className={styles.title}>Выбор тарифа и срока</h3>
                </div>
                <div className={styles.chartContainer}>
                    <div className={styles.chart}>
                        <p style={{ textAlign: 'center', padding: '60px', color: '#888' }}>
                            Данные недоступны
                        </p>
                    </div>
                    <div className={styles.chart}>
                        <p style={{ textAlign: 'center', padding: '60px', color: '#888' }}>
                            Данные недоступны
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    // ✅ Формируем данные для "Популярного тарифа"
    const popularTariffItems = [
        { label: 'Индивидуальный', value: tariffData.individual_count, color: '#D6D6D6' },
        { label: 'Корпоративный', value: tariffData.corporate_count, color: '#635EE7' },
        { label: 'Корпоративный поставщик', value: tariffData.supplier_count, color: '#FFC107' },
        { label: 'Поставщик', value: tariffData.mother_tariff_count, color: '#28A745' }, // Можно заменить на другое значение, если нужно
        { label: 'Остальные', value: 0, color: '#FFC107' }, // Остальные — пока 0, можно рассчитать как остаток
    ];

    // Сумма всех тарифов
    const totalTariffs = popularTariffItems.reduce((sum, item) => sum + item.value, 0);

    // Преобразуем в проценты
    const popularTariffData = popularTariffItems.map(item => ({
        id: item.label,
        value: totalTariffs > 0 ? (item.value / totalTariffs) * 100 : 0,
        label: `${item.label} ${totalTariffs > 0 ? Math.round((item.value / totalTariffs) * 100) + '%' : '0%'}`,
        color: item.color,
    }));

    // ✅ Формируем данные для "Оплаченного срока"
    const paidDurationItems = [
        { label: '1 месяц', value: tariffData.one_month_count, color: '#D6D6D6' },
        { label: '3 месяца', value: tariffData.three_month_count, color: '#635EE7' },
        { label: '6 месяцев', value: tariffData.six_month_count, color: '#28A745' },
        { label: '1 год', value: tariffData.twelve_month_count, color: '#FFC107' },
    ];

    const totalDurations = paidDurationItems.reduce((sum, item) => sum + item.value, 0);

    const paidDurationData = paidDurationItems.map(item => ({
        id: item.label,
        value: totalDurations > 0 ? (item.value / totalDurations) * 100 : 0,
        label: `${item.label} ${totalDurations > 0 ? Math.round((item.value / totalDurations) * 100) + '%' : '0%'}`,
        color: item.color,
    }));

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
                        {popularTariffData.map(item => (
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
                        {paidDurationData.map(item => (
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
        </div>
    );
};

export default TariffAndDurationSelection;