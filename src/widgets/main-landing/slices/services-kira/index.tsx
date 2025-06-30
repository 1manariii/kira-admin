import clsx from 'clsx';
import { MdOutlineArrowForwardIos } from 'react-icons/md';
import {
    botDesk,
    botMobi,
    partnerDesk,
    partnerMobi,
    reportDesk,
    reportMobi,
    vpmMobi,
    vpnDesk
} from 'shared/assets/img/main';
import {
    BoltJSX,
    ChartJSX,
    CheckCircleJSX,
    DollarJSX,
    DownloadJSX,
    EyeJSX,
    IncognitoJSX,
    IPhoneJSX,
    LinkJSX,
    LockJSX,
    MagniferJSX,
    NotesJSX,
    SettingsJSX,
    StarJSX,
    User2JSX
} from 'shared/assets/svg/main/icons';
import styles from 'widgets/main-landing/main.module.scss';
import { useEffect, useState } from 'react';

export const ServicesKira = () => {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const handleResize = () => setIsMobile(window.innerWidth < 1024);
            handleResize();
            window.addEventListener('resize', handleResize);
            return () => window.removeEventListener('resize', handleResize);
        }
    }, []);

    const onNavigateLink = (url?: string) => {
        if (!url) return;
        window.open(url.trim(), '_blank');
    };

    const dataList = [
        {
            id: 'report',
            bigTitle: '<span>КИРА.</span>Досье',
            title: 'Инструмент для проверки контрагентов',
            isDev: false,
            link: 'https://dosie.kira.pw/ ',
            description:
                'Помогает оценить надежность, анализировать финансовую отчетность и проверять репутацию. Интеграция с госреестрами и удобный экспорт данных позволяют минимизировать риски и принимать взвешенные решения.',
            items: [
                { icon: <StarJSX />, name: 'Надежность и репутация' },
                { icon: <BoltJSX />, name: 'Интеграция с гос. базами' },
                { icon: <DownloadJSX />, name: 'Экспорт отчетов' },
                { icon: <NotesJSX />, name: 'Финансовая и бухгалтерская отчетность' },
                { icon: <ChartJSX />, name: 'Детальные профили компаний' }
            ],
            images: {
                desktop: reportDesk,
                mobi: reportMobi
            }
        },
        {
            id: 'partner',
            bigTitle: '<span>КИРА.</span>Партнер',
            title: 'Зарабатывайте вместе с нами',
            isDev: true,
            description:
                'Приглашайте новых пользователей и получайте выгоду! Рекомендуйте KIRA друзьям, коллегам и знакомым, за каждого привлеченного клиента вы получаете вознаграждение, делая процесс еще приятнее и выгоднее.',
            items: [
                { icon: <LinkJSX />, name: 'Реферальная программа' },
                { icon: <ChartJSX />, name: 'Аналитика и статистика' },
                { icon: <User2JSX />, name: 'Управление клиентами' },
                { icon: <DollarJSX />, name: 'Монетизация и выплаты' },
                { icon: <SettingsJSX />, name: 'Гибкие инструменты' }
            ],
            images: {
                desktop: partnerDesk,
                mobi: partnerMobi
            }
        },
        {
            id: 'bot',
            bigTitle: '<span>КИРА.</span>Бот',
            title: 'Ваш универсальный помощник',
            link: 'https://t.me/kira_search_bot ',
            isBlank: true,
            isDev: false,
            description:
                'Упрощает работу с платформой. Поможет быстро находить нужную информацию, сравнивать цены, анализировать предложения и получать доступ к сервисам даже с мобильного устройства. Всегда под рукой для оперативных решений!',
            items: [
                {
                    icon: <IPhoneJSX />,
                    name: 'Доступ к платформе с мобильного устройства'
                },
                { icon: <ChartJSX />, name: 'Анализ предложений' },
                { icon: <MagniferJSX />, name: 'Быстрый поиск нужной информации' },
                { icon: <BoltJSX />, name: 'Сравнение цен и условий сотрудничества' }
            ],
            images: {
                desktop: botDesk,
                mobi: botMobi
            }
        },
        {
            id: 'vpn',
            bigTitle: '<span>КИРА.</span>VPN',
            title: 'Ваша цифровая крепость в мире онлайн',
            isDev: false,
            link: 'https://vpn.kira.pw/ ',
            description:
                'Устали от ограничений в интернете? Хотите защитить свои данные и сохранить анонимность? KИRA.VPN - это ваш надежный щит в цифровом мире! С его помощью вы получите доступ к свободному Интернету, где бы вы ни находились.',
            images: {
                desktop: vpnDesk,
                mobi: vpmMobi
            },
            items: [
                { icon: <IncognitoJSX />, name: 'Конфиденциальность' },
                { icon: <BoltJSX />, name: 'Быстрая скорость соединения' },
                { icon: <EyeJSX />, name: 'Свободный доступ к контенту' },
                { icon: <LockJSX />, name: 'Защита данных' },
                { icon: <CheckCircleJSX />, name: 'Простое подключение' }
            ]
        }
    ];

    return (
        <section className={clsx('container', styles.section)}>
            <div className={styles.rowTitleLeft}>
                <h3 className={styles.titleLeft}>
                    <span>Мощные встроенные сервисы</span>
                    <br />
                    для вашего бизнеса
                </h3>
            </div>
            <div className={styles.four}>
                {dataList.map(item => (
                    <div key={item.id} className={styles.card}>
                        {isMobile && (
                            <>
                                <div className={styles.row}>
                                    <div className={styles.bigTitle}>
                                        <div
                                            className={styles.name}
                                            dangerouslySetInnerHTML={{ __html: item.bigTitle }}
                                        />
                                        {item.isDev && (
                                            <div className={styles.inDev}>В разработке</div>
                                        )}
                                    </div>
                                    <div
                                        onClick={() => onNavigateLink(item.link)}
                                        className={clsx(
                                            styles.navigate,
                                            item.isDev && styles.disabled
                                        )}
                                        role="button"
                                        tabIndex={0}
                                        aria-disabled={item.isDev}
                                    >
                                        <MdOutlineArrowForwardIos />
                                    </div>
                                </div>
                                <div className={styles.title}>{item.title}</div>
                                <div className={styles.description}>{item.description}</div>
                            </>
                        )}
                        <div className={styles.cardFlex}>
                            <div className={styles.images}>
                                <img
                                    className={clsx(
                                        styles.desktop,
                                        !item.images.mobi && styles.full
                                    )}
                                    src={item.images.desktop}
                                    alt={`${item.id}-desktop`}
                                />
                                {item.images.mobi && (
                                    <img
                                        className={styles.mobi}
                                        src={item.images.mobi}
                                        alt={`${item.id}-mobile`}
                                    />
                                )}
                            </div>
                            <div className={styles.info}>
                                {!isMobile && (
                                    <>
                                        <div className={styles.row}>
                                            <div className={styles.bigTitle}>
                                                <div
                                                    className={styles.name}
                                                    dangerouslySetInnerHTML={{
                                                        __html: item.bigTitle
                                                    }}
                                                />
                                                {item.isDev && (
                                                    <div className={styles.inDev}>
                                                        В разработке
                                                    </div>
                                                )}
                                            </div>
                                            <div
                                                onClick={() => onNavigateLink(item.link)}
                                                className={clsx(
                                                    styles.navigate,
                                                    item.isDev && styles.disabled
                                                )}
                                                role="button"
                                                tabIndex={0}
                                                aria-disabled={item.isDev}
                                            >
                                                <MdOutlineArrowForwardIos />
                                            </div>
                                        </div>
                                        <div className={styles.title}>{item.title}</div>
                                        <div className={styles.description}>
                                            {item.description}
                                        </div>
                                    </>
                                )}

                                <div className={styles.list}>
                                    {item.items.map((listItem, index) => (
                                        <div
                                            className={styles.item}
                                            key={`${item.id}-${listItem.name}-${index}`}
                                        >
                                            <div className={styles.itemIcon}>{listItem.icon}</div>
                                            <div className={styles.itemName}>{listItem.name}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};