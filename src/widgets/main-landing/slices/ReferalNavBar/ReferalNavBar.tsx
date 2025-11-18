import ClipIcon from "assets/ClipIcon";
import { useGetUser, useReferralUrl } from "features/profile/api";
import { useReferralSummary } from "features/referral-stats/api";
import { useReferralClientList } from "features/referral/api";
import { useCreateWithdrawal } from "features/referral/api/useCreateWithdrawal";
import { FC, useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { FaQuestionCircle } from "react-icons/fa";
import { FaChartLine, FaLink, FaMoneyBillWave, FaUsers } from "react-icons/fa6";
import { NavLink, useLocation } from "react-router";
import Popup from "reactjs-popup";
import { useAlertMessage } from "shared/hooks";
import { useMediaQuery } from "shared/hooks/useMediaQuery";
import { Button } from "shared/ui/form/button";
import { Input } from "shared/ui/form/input";

import './ReferalNavBar.scss'

interface IProps { }

const ReferalNavBar: FC<IProps> = () => {
    const isServer = typeof window === 'undefined';
    if (isServer) {
        // Возвращаем минимальную версию для сервера
        return (
            <div className="referal-nav-bar__wrapper">
                <div className="referal-nav-bar__content container">
                    <div className="referal-nav-bar__item referal-nav-bar__item--balance">
                        <span>Баланс: <strong>0</strong> RUB</span>
                    </div>
                    {/* Минимальная навигация без интерактивности */}
                    <ul className="referal-nav-bar__list">
                        <li className="referal-nav-bar__list-item referal-nav-bar__list-item--link">
                            <button
                                className={`referal-nav-bar__link referal-nav-bar__link-btn`}
                                disabled={false}
                                aria-label="Реферальная ссылка"
                            >
                                <FaLink size={20} />
                                Реферальная ссылка
                            </button>
                        </li>
                        {/* Аналитика */}
                        <li className="referal-nav-bar__list-item">
                            <a
                                href="/"
                                className={`referal-nav-bar__link`}
                                aria-label="Аналитика"
                            >
                                <FaChartLine size={20} />
                                Аналитика
                            </a>
                        </li>

                        {/* Мои клиенты */}
                        <li className="referal-nav-bar__list-item">
                            <a
                                href="/clients/"
                                className={`referal-nav-bar__link`}
                                aria-label={`Мои клиенты`}
                            >
                                <FaUsers size={20} />
                                Мои клиенты
                                <span className="referal-nav-bar__count">0</span>
                            </a>
                        </li>

                        {/* Инструкции */}
                        <li className="referal-nav-bar__list-item">
                            <a
                                href="/info_and_help/"
                                className={`referal-nav-bar__link`}
                                aria-label="Инструкции и помощь"
                            >
                                <FaQuestionCircle size={20} />
                                Инструкции
                            </a>
                        </li>
                    </ul>
                    <div className="referal-nav-bar__item referal-nav-bar__item--withdraw">
                        <Button
                            onClick={() => setIsWithdrawalOpen(true)}
                            size={'default'}
                        >
                            Вывести средства
                        </Button>
                    </div>
                </div>
            </div>
        );
    }
    const location = useLocation();
    const { userData } = useGetUser();
    const { control, getValues, setValue, handleSubmit } = useForm({
        defaultValues: {
            referralLink: "",
            contact: "",
            amount: "",
            comment: "",
        },
    });

    const { data: clientsData } = useReferralClientList(1, 15);
    const { data: summary } = useReferralSummary();
    const [isWithdrawalOpen, setIsWithdrawalOpen] = useState(false);
    const { addAlertMessage } = useAlertMessage();
    const { mutate: createWithdrawal, isPending: isWithdrawalPending } = useCreateWithdrawal({
        onSuccess: () => {
            addAlertMessage('Запрос на вывод успешно отправлен', 'success');
            setIsWithdrawalOpen(false);
        },
        onError: (error: Error) => {
            addAlertMessage('Ошибка при запросе вывода', 'error');
            console.error("Ошибка вывода:", error);
        },
    });

    const [isLinkOpen, setIsLinkOpen] = useState(false);
    const { referralUrl, isPending } = useReferralUrl();

    // Адаптивность без библиотек
    const isMobile = useMediaQuery('(max-width: 1150px)');

    useEffect(() => {
        if (referralUrl) {
            setValue('referralLink', referralUrl, {
                shouldValidate: false,
                shouldDirty: false,
                shouldTouch: false,
            });
        }
    }, [referralUrl, setValue]);

    const copyReferralLink = () => {
        // Добавьте проверку на сервер
        if (typeof window === 'undefined') return;

        const link = getValues('referralLink');
        if (link && navigator.clipboard) {
            navigator.clipboard.writeText(link)
                .then(() => {
                    addAlertMessage("Ссылка скопирована. Отправьте её клиенту.", "info");
                })
                .catch(() => {
                    addAlertMessage("Не удалось скопировать ссылку", "error");
                });
        }
    };

    const isActive = (path: string) => {
        if (path === '/') return location.pathname === '/';
        return location.pathname.startsWith(path);
    };

    const onCloseWithdrawal = () => {
        setIsWithdrawalOpen(false)
    }

    const dropdownRef = useRef<HTMLDivElement>(null);

    const toggleLink = () => {
        if (referralUrl || userData?.is_verified) {
            if (isLinkOpen) {
                setIsLinkOpen(false);
            } else {
                copyReferralLink();
                setIsLinkOpen(true);
            }
        } else {
            addAlertMessage('Необходимо подтвердить Email', 'error')
        }
    };

    const handleInputClick = () => {
        copyReferralLink();
    };

    const closeLink = () => {
        setIsLinkOpen(false);
    };

    // В обработчике клика вне dropdown используем closeLink вместо toggleLink
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (isLinkOpen && dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                closeLink(); // Просто закрываем, без дополнительной логики
            }
        };

        document.addEventListener('click', handleClickOutside);
        return () => {
            document.removeEventListener('click', handleClickOutside);
        };
    }, [isLinkOpen]); // Убрал toggleLink из зависимостей


    return (
        <div className="referal-nav-bar__wrapper">
            <div className="referal-nav-bar__content container">
                {/* Баланс */}
                <div className="referal-nav-bar__item referal-nav-bar__item--balance">
                    {!isMobile && (
                        <span>
                            Баланс: <strong>{summary?.balance?.toLocaleString() || 0}</strong> RUB
                        </span>
                    )}
                    {isMobile && (
                        <div className="referal-nav-bar__balance-mobile">
                            <strong>{summary?.balance?.toLocaleString() || 0}</strong>
                            <span>RUB</span>
                        </div>
                    )}
                </div>

                {/* Навигация */}
                <ul className="referal-nav-bar__list">
                    {/* Реферальная ссылка */}
                    <li className="referal-nav-bar__list-item referal-nav-bar__list-item--link">
                        <button
                            className={`referal-nav-bar__link referal-nav-bar__link-btn ${isLinkOpen ? 'active' : ''}`}
                            onClick={toggleLink}
                            disabled={isPending}
                            aria-label="Реферальная ссылка"
                        >
                            <FaLink size={isMobile ? 18 : 20} />
                            {!isMobile && "Реферальная ссылка"}
                        </button>

                        {/* Выпадашка — только на десктопе/планшете */}
                        {isLinkOpen && (
                            <div
                                ref={dropdownRef}
                                className="referal-nav-bar-link__wrapper"
                            >
                                <div className="referal-nav-bar-link__body">
                                    <span className="referal-nav-bar-link__title">
                                        Ссылка скопирована
                                    </span>
                                    <Input
                                        control={control}
                                        name="referralLink"
                                        startIcon={<ClipIcon />}
                                        readOnly
                                        placeholder={isPending ? "Загрузка..." : ""}
                                        onClick={handleInputClick}
                                        style={{ cursor: 'pointer' }}
                                    />
                                    <span className="referal-nav-bar-link__description">
                                        Зарегистрируйте клиента и получайте 25% с каждого платежа.
                                    </span>
                                </div>
                            </div>
                        )}
                    </li>

                    {/* Аналитика */}
                    <li className="referal-nav-bar__list-item">
                        <NavLink
                            to="/"
                            className={`referal-nav-bar__link ${isActive('/') ? 'active' : ''}`}
                            aria-label="Аналитика"
                        >
                            <FaChartLine size={isMobile ? 18 : 20} />
                            {!isMobile && "Аналитика"}
                        </NavLink>
                    </li>

                    {/* Мои клиенты */}
                    <li className="referal-nav-bar__list-item">
                        <NavLink
                            to="/clients/"
                            className={`referal-nav-bar__link ${isActive('/clients/') ? 'active' : ''}`}
                            aria-label={`Мои клиенты${clientsData?.count ? `, ${clientsData.count}` : ''}`}
                        >
                            <FaUsers size={isMobile ? 18 : 20} />
                            {!isMobile ? (
                                <>
                                    Мои клиенты
                                    <span className="referal-nav-bar__count">{clientsData?.count || 0}</span>
                                </>
                            ) : (
                                clientsData?.count && clientsData.count > 0 && (
                                    <span className="referal-nav-bar__count--mobile">{clientsData.count}</span>
                                )
                            )}
                        </NavLink>
                    </li>

                    {/* Инструкции */}
                    <li className="referal-nav-bar__list-item">
                        <NavLink
                            to="/info_and_help/"
                            className={`referal-nav-bar__link ${isActive('/info_and_help/') ? 'active' : ''}`}
                            aria-label="Инструкции и помощь"
                        >
                            <FaQuestionCircle size={isMobile ? 18 : 20} />
                            {!isMobile && "Инструкции"}
                        </NavLink>
                    </li>


                </ul>

                {/* Вывод средств */}
                <div className="referal-nav-bar__item referal-nav-bar__item--withdraw">
                    <Popup
                        open={isWithdrawalOpen}
                        onClose={onCloseWithdrawal}
                        modal
                        closeOnDocumentClick
                        overlayStyle={{ background: 'rgba(0,0,0,0.5)' }}
                        contentStyle={{
                            padding: '24px',
                            borderRadius: '12px',
                            maxWidth: '90vw',
                            background: '#fff',
                        }}
                    >
                        <div>
                            <div className="referal-popup__header">
                                <h3 className="referal-popup__title">Запрос на вывод средств</h3>
                                <button className='referal-popup__close' onClick={onCloseWithdrawal}>
                                    <svg
                                        width='32'
                                        height='32'
                                        viewBox='0 0 32 32'
                                        fill='none'
                                        xmlns='http://www.w3.org/2000/svg'
                                    >
                                        <path
                                            d='M19.75 12.25L12.25 19.75M12.25 12.25L19.7499 19.75'
                                            stroke='#8A7DE7'
                                            strokeWidth='1.5'
                                            strokeLinecap='round'
                                        />
                                        <path
                                            d='M31 16C31 23.0711 31 26.6066 28.8033 28.8033C26.6066 31 23.0711 31 16 31C8.92893 31 5.3934 31 3.1967 28.8033C1 26.6066 1 23.0711 1 16C1 8.92893 1 5.3934 3.1967 3.1967C5.3934 1 8.92893 1 16 1C23.0711 1 26.6066 1 28.8033 3.1967C30.2639 4.65731 30.7533 6.70983 30.9173 10'
                                            stroke='#8A7DE7'
                                            strokeWidth='1.5'
                                            strokeLinecap='round'
                                        />
                                    </svg>
                                </button>
                            </div>

                            <p className="referal-popup__subtitle">
                                Укажите контакт и сумму для вывода.
                            </p>

                            <form onSubmit={handleSubmit((data) => {
                                const amount = Number(data.amount);
                                if (!data.contact?.trim() || !amount || amount <= 0) {
                                    addAlertMessage('Заполните все обязательные поля', 'error');
                                    return;
                                }

                                createWithdrawal({
                                    contact: data.contact.trim(),
                                    amount,
                                    comment: data.comment?.trim() || undefined,
                                });
                            })}>
                                <div className="referal-popup__field">
                                    <Input control={control} name="contact" label="Контакт (email или телефон)*" />
                                </div>

                                <div className="referal-popup__field">
                                    <Input control={control} name="amount" label="Сумма (RUB)*" />
                                </div>

                                <div className="referal-popup__field">
                                    <Input control={control} name="comment" label="Комментарий (необязательно)" textArea />
                                </div>

                                <div className="referal-popup__actions">
                                    <Button
                                        type="button"
                                        onClick={() => setIsWithdrawalOpen(false)}
                                        style={{
                                            padding: '8px 16px',
                                            background: '#f1f1f1',
                                            color: 'gray',
                                            border: 'none',
                                            borderRadius: '6px',
                                            cursor: 'pointer',
                                        }}
                                    >
                                        Отмена
                                    </Button>
                                    <Button
                                        type="submit"
                                        disabled={isWithdrawalPending}
                                    >
                                        {isWithdrawalPending ? 'Отправка...' : 'Отправить запрос'}
                                    </Button>
                                </div>
                            </form>
                        </div>
                    </Popup>

                    <Button
                        onClick={() => setIsWithdrawalOpen(true)}
                        size={isMobile ? 'small' : 'default'}
                    >
                        {isMobile ? <FaMoneyBillWave size={16} /> : 'Вывести средства'}
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default ReferalNavBar;