import * as React from 'react';
import { PieChart } from '@mui/x-charts/PieChart';
import styles from './style.module.scss';
import { useReferralTariff } from 'features/referral-stats/api';

const TariffAndDurationSelection = () => {
    const { data: tariffData, isLoading } = useReferralTariff('KIRA');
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

    // Адаптивные настройки для графиков
    const getChartSettings = React.useMemo(() => {
        if (typeof window === 'undefined') {
            return {
                height: 300,
                innerRadius: 92,
                outerRadius: 110,
                fontSize: 16
            };
        }

        const width = window.innerWidth;

        if (width < 360) {
            return {
                height: 200,
                innerRadius: 60,
                outerRadius: 75,
                fontSize: 11
            };
        }

        if (width < 480) {
            return {
                height: 220,
                innerRadius: 70,
                outerRadius: 85,
                fontSize: 12
            };
        }

        if (width < 600) {
            return {
                height: 240,
                innerRadius: 75,
                outerRadius: 90,
                fontSize: 13
            };
        }

        if (width < 768) {
            return {
                height: 260,
                innerRadius: 80,
                outerRadius: 95,
                fontSize: 15
            };
        }

        if (width < 1024) {
            return {
                height: 280,
                innerRadius: 85,
                outerRadius: 100,
                fontSize: 14
            };
        }

        return {
            height: 300,
            innerRadius: 92,
            outerRadius: 110,
            fontSize: 16
        };
    }, []);

    const { height, innerRadius, outerRadius, fontSize } = getChartSettings;

    if (isLoading) {
        return (
            <div className={styles.container}>
                <div className={styles.header}>
                    <h3 className={styles.title}>Выбор тарифа и срока</h3>
                    <div className={styles.yearSelector}>
                        <select
                            value={2025}
                            className={styles.select}
                        >
                            <option key={2025} value={2025}>
                                2025
                            </option>
                        </select>
                    </div>
                </div>
                <div className={styles.chartContainer}>
                    <div className={styles.chart}>
                        <p className={styles.loadingState}>
                            Загрузка данных...
                        </p>
                    </div>
                    <div className={styles.chart}>
                        <p className={styles.loadingState}>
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
                    <div className={styles.yearSelector}>
                        <select
                            value={2025}
                            className={styles.select}
                        >
                            <option key={2025} value={2025}>
                                2025
                            </option>
                        </select>
                    </div>
                </div>
                <div className={styles.chartContainer}>
                    <div className={styles.chart}>
                        <p className={styles.errorState}>
                            Данные недоступны
                        </p>
                    </div>
                    <div className={styles.chart}>
                        <p className={styles.errorState}>
                            Данные недоступны
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    // Формируем данные для "Популярного тарифа"
    const popularTariffItems = [
        { label: 'Индивидуальный', value: tariffData.individual_count, color: '#D6D6D6' },
        { label: 'Корпоративный', value: tariffData.corporate_count, color: '#635EE7' },
        { label: 'Корпоративный поставщик', value: tariffData.supplier_count, color: '#FFC107' },
        { label: 'Поставщик', value: tariffData.supplier_count, color: '#28A745' },
        { label: 'Остальные', value: 0, color: '#FF5722' },
    ];

    const totalTariffs = popularTariffItems.reduce((sum, item) => sum + item.value, 0);

    // Сокращаем названия для мобильных
    const getTariffLabel = (label: string) => {
        if (!isMobile) return label;
        const shortLabels: { [key: string]: string } = {
            'Индивидуальный': 'Индивид.',
            'Корпоративный': 'Корпорат.',
            'Корпоративный поставщик': 'Корп. постав.',
            'Поставщик': 'Поставщик',
            'Остальные': 'Остальные'
        };
        return shortLabels[label] || label;
    };

    const popularTariffData = popularTariffItems.map(item => {
        const percent = totalTariffs > 0 ? Math.round((item.value / totalTariffs) * 100) : 0;
        return {
            id: item.label,
            value: percent,
            label: `${getTariffLabel(item.label)}: ${item.value}шт. — ${percent}%`,
            color: item.color,
            rawValue: item.value, // опционально, если понадобится позже
        };
    });

    // Формируем данные для "Оплаченного срока"
    const paidDurationItems = [
        { label: '1 месяц', value: tariffData.one_month_count, color: '#D6D6D6' },
        { label: '3 месяца', value: tariffData.three_month_count, color: '#635EE7' },
        { label: '6 месяцев', value: tariffData.six_month_count, color: '#28A745' },
        { label: '1 год', value: tariffData.twelve_month_count, color: '#FFC107' },
    ];

    const totalDurations = paidDurationItems.reduce((sum, item) => sum + item.value, 0);

    // Сокращаем названия для мобильных
    const getDurationLabel = (label: string) => {
        if (!isMobile) return label;
        const shortLabels: { [key: string]: string } = {
            '1 месяц': '1 мес.',
            '3 месяца': '3 мес.',
            '6 месяцев': '6 мес.',
            '1 год': '1 год'
        };
        return shortLabels[label] || label;
    };

    const paidDurationData = paidDurationItems.map(item => {
        const count = item.value ?? 0;
        const percent = totalDurations > 0 ? Math.round((count / totalDurations) * 100) : 0;
        return {
            id: item.label,
            value: percent, // PieChart ожидает процентное значение для сектора
            label: `${getDurationLabel(item.label)}: ${count}шт. — ${percent}%`,
            color: item.color,
            rawValue: count, // опционально
        };
    });

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h3 className={styles.title}>Выбор тарифа и срока</h3>
                <div className={styles.yearSelector}>
                    <select
                        value={2025}
                        className={styles.select}
                    >
                        <option key={2025} value={2025}>
                            2025
                        </option>
                    </select>
                </div>
            </div>

            <div className={styles.chartContainer}>
                {/* Популярный тариф */}
                <div className={styles.chart}>
                    <PieChart
                        series={[
                            {
                                data: popularTariffData,
                                innerRadius: innerRadius,
                                outerRadius: outerRadius,
                                paddingAngle: 2,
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
                            className={styles.donutLabel}
                            style={{ fontSize: fontSize }}
                        >
                            ПОПУЛЯРНЫЙ
                        </text>
                        <text
                            x="50%"
                            y="58%"
                            textAnchor="middle"
                            dominantBaseline="middle"
                            className={styles.donutLabel}
                            style={{ fontSize: fontSize }}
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
                            '&.MuiChartsWrapper-root': {
                                width: '100% !important',
                                maxWidth: 'none !important',
                                '& > svg': {
                                    width: '100% !important',
                                    height: 'auto !important'
                                }
                            }
                        }}
                    >
                        <text
                            x="50%"
                            y="50%"
                            textAnchor="middle"
                            dominantBaseline="middle"
                            className={styles.donutLabel}
                            style={{ fontSize: fontSize }}
                        >
                            ОПЛАЧЕННЫЙ
                        </text>
                        <text
                            x="50%"
                            y="58%"
                            textAnchor="middle"
                            dominantBaseline="middle"
                            className={styles.donutLabel}
                            style={{ fontSize: fontSize }}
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