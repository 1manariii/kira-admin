import { FC, useEffect, useState } from "react";
import { useLocation } from "react-router";
import { Button } from "shared/ui/form/button";
import { LinkJSX } from "shared/assets/svg/main/icons";
import './ReferalNavBar.scss';
import { Input } from "shared/ui/form/input";
import { useForm } from "react-hook-form"; // 👈 setValue — внутри useForm, не импортится отдельно
import ClipIcon from "assets/ClipIcon";
import { useReferralUrl } from "features/profile/api"; // 👈 Ваш кастомный хук
import { useAlertMessage } from "shared/hooks";
import { useCreateWithdrawal } from "features/referral/api/useCreateWithdrawal";
import { CreateWithdrawalRequest } from "shared/services/types/referral.types";
import Popup from "reactjs-popup";
import { useReferralSummary } from "features/referral-stats/api";
import { useReferralClientList } from "features/referral/api";

interface IProps {
}

const ReferalNavBar: FC<IProps> = () => {
    const location = useLocation();
    const { control, getValues, setValue, reset, handleSubmit } = useForm({
        defaultValues: {
            referralLink: "",   // исправлено написание (см. ниже)
            contact: "",
            amount: "",         // оставляем строкой — input возвращает строку
            comment: "",
        },
    });

    const { data: clientsData } = useReferralClientList(
        1,
        15,
    );
    const { data: summary, isLoading } = useReferralSummary();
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

    const { referralUrl, isPending, isError } = useReferralUrl();

    useEffect(() => {
        if (referralUrl) {
            setValue('referralLink', referralUrl, {
                shouldValidate: false,
                shouldDirty: false,
                shouldTouch: false
            });
        }
    }, [referralUrl, setValue]);
    const copyReferralLink = () => {
        const link = getValues('referralLink');
        if (link) {
            navigator.clipboard.writeText(link)
                .then(() => {
                    addAlertMessage("Ссылка скопирована в буфер обмена. Отправьте её клиенту.", "info");
                })
                .catch(() => {
                    addAlertMessage("Не удалось скопировать ссылку", "error");
                });
        }
    };
    const toggleLink = () => {
        if (isLinkOpen) {
            setIsLinkOpen(false);
        } else {
            copyReferralLink();
            setIsLinkOpen(true);
        }
    };

    const isActive = (path: string) => {
        if (path === '/') {
            return location.pathname === '/';
        }
        return location.pathname.startsWith(path);
    };

    return (
        <div className="referal-nav-bar__wrapper">
            <div className="referal-nav-bar__content container">
                <div className="referal-nav-bar__item">
                    <span>
                        Баланс: <strong>{summary?.balance}</strong> RUB
                    </span>
                </div>
                <ul className="referal-nav-bar__list">
                    <li className="referal-nav-bar__list-item referal-nav-bar__list-item--dropdown">
                        <button
                            className={`referal-nav-bar__link referal-nav-bar__link-btn ${isLinkOpen ? 'active' : ''}`}
                            onClick={toggleLink}
                            disabled={isPending}
                        >
                            <LinkJSX className={`referal-icon ${isLinkOpen ? 'rotated' : ''}`} />
                            Реферальная ссылка
                        </button>

                        {isLinkOpen && (
                            <div className="referal-nav-bar-link__wrapper">
                                <div className="referal-nav-bar-link__body">
                                    <span className="referal-nav-bar-link__title">
                                        Ссылка скопирована, отправьте её клиенту
                                    </span>

                                    <Input
                                        control={control}
                                        name="referralLink"
                                        startIcon={<ClipIcon />}
                                        readOnly
                                        placeholder={isPending ? "Загрузка ссылки..." : ""}
                                        aria-label="Реферальная ссылка"
                                        onClick={copyReferralLink}
                                        style={{ cursor: 'pointer' }}
                                    />

                                    <span className="referal-nav-bar-link__description">
                                        Зарегистрируйте клиента через эту ссылку и получайте 20% с каждого платежа.
                                    </span>
                                </div>
                            </div>
                        )}
                    </li>
                    <li className="referal-nav-bar__list-item">
                        <a
                            href="/"
                            className={`referal-nav-bar__link ${isActive('/') ? 'active' : ''}`}
                        >
                            Аналитика
                        </a>
                    </li>
                    <li className="referal-nav-bar__list-item">
                        <a
                            href="/info_and_help/"
                            className={`referal-nav-bar__link ${isActive('/info_and_help/') ? 'active' : ''}`}
                        >
                            Инструкции и помощь
                        </a>
                    </li>
                    <li className="referal-nav-bar__list-item">
                        <a
                            href="/clients/"
                            className={`referal-nav-bar__link ${isActive('/clients/') ? 'active' : ''}`}
                        >
                            Мои клиенты
                        </a>
                        <span className="referal-nav-bar__count">{clientsData?.count || 0}</span>
                    </li>
                </ul>
                <div className="referal-nav-bar__item">
                    <Popup
                        open={isWithdrawalOpen}
                        onClose={() => setIsWithdrawalOpen(false)}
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
                            <h3 style={{ margin: 0, fontSize: '20px', fontWeight: 600, textAlign: 'center' }}>Запрос на вывод средств</h3>
                            <p style={{ color: '#666', marginTop: '8px', marginBottom: '24px', textAlign: 'center' }}>
                                Укажите контакт и сумму для вывода.
                            </p>

                            <form onSubmit={handleSubmit((data) => {
                                const amount = Number(data.amount);
                                if (!data.contact || !amount || amount <= 0) {
                                    addAlertMessage('Заполните все поля корректно', 'error');
                                    return;
                                }

                                createWithdrawal({
                                    contact: data.contact,
                                    amount,
                                    comment: data.comment || undefined,
                                });
                            })}>
                                <div style={{ marginBottom: '16px' }}>
                                    <Input control={control} name="contact" label="Контакт (email или телефон)*" />
                                </div>

                                <div style={{ marginBottom: '16px' }}>
                                    <Input control={control} name="amount" label="Сумма (RUB)*" />
                                </div>

                                <div style={{ marginBottom: '24px' }}>
                                    <Input control={control} name="comment" label="Комментарий (необязательно)" textArea />
                                </div>

                                <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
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
                                        style={{
                                            padding: '8px 16px',
                                            background: '#8a7de7',
                                            color: '#fff',
                                            border: 'none',
                                            borderRadius: '6px',
                                            cursor: 'pointer',
                                            opacity: isWithdrawalPending ? 0.7 : 1,
                                        }}
                                    >
                                        {isWithdrawalPending ? 'Отправка...' : 'Отправить запрос'}
                                    </Button>
                                </div>
                            </form>
                        </div>
                    </Popup>

                    <Button onClick={() => setIsWithdrawalOpen(true)}>
                        Вывести средства
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default ReferalNavBar;