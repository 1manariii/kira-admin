import { FC, useState } from "react";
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

const ReferalNavBar: FC = () => {
    const location = useLocation();
    const { control, getValues, setValue } = useForm({
        defaultValues: {
            referalLink: "", // начальное значение
        },
    });
    const [isWithdrawalOpen, setIsWithdrawalOpen] = useState(false);
    const { addAlertMessage } = useAlertMessage();
    const { mutate: createWithdrawal, isPending: isWithdrawalPending } = useCreateWithdrawal({
        onSuccess: () => {
            addAlertMessage('Запрос на вывод успешно отправлен', 'success');
            setIsWithdrawalOpen(false); // Закрываем модалку
        },
        onError: (error: Error) => {
            addAlertMessage('Ошибка при запросе вывода', 'error');
            console.error("Ошибка вывода:", error);
        },
    });
    const [isLinkOpen, setIsLinkOpen] = useState(false);

    // 🟩 Получаем данные из кастомного хука
    const { referralUrl, isPending, isError } = useReferralUrl(); // 👈 Используем правильные имена полей!

    // 🔁 Подставляем ссылку в форму при её загрузке (только если есть и ещё не установлена)
    if (referralUrl && !getValues('referalLink')) {
        setValue('referalLink', referralUrl); // 👈 setValue — из useForm, не импортится!
    }

    const toggleLink = () => {
        setIsLinkOpen(prev => {
            const newValue = !prev;
            if (!newValue) return newValue; // Не копируем, если закрываем

            // ✅ Копируем ссылку из формы (уже заполненной)
            const referalLink = getValues('referalLink');
            if (referalLink) {
                navigator.clipboard.writeText(referalLink);
            }
            return newValue;
        });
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
                        Баланс: <strong>18 575</strong> RUB
                    </span>
                </div>
                <ul className="referal-nav-bar__list">
                    <li className="referal-nav-bar__list-item referal-nav-bar__list-item--dropdown">
                        <button
                            className={`referal-nav-bar__link referal-nav-bar__link-btn ${isLinkOpen ? 'active' : ''}`}
                            onClick={toggleLink}
                            disabled={isPending} // 👈 Используем isPending вместо isLoading
                        >
                            <LinkJSX className={`referal-icon ${isLinkOpen ? 'rotated' : ''}`} />
                            Реферальная ссылка
                        </button>

                        {/* Условный рендер блока */}
                        {isLinkOpen && (
                            <div className="referal-nav-bar-link__wrapper">
                                <div className="referal-nav-bar-link__body">
                                    <span className="referal-nav-bar-link__title">
                                        Ссылка скопирована, отправьте её клиенту
                                    </span>
                                    <Input
                                        control={control}
                                        name="referalLink"
                                        startIcon={<ClipIcon />}
                                        readOnly
                                        placeholder={isPending ? "Загрузка ссылки..." : ""}
                                        aria-label="Реферальная ссылка"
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
                        <span className="referal-nav-bar__count">10</span>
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
                            width: '400px',
                            maxWidth: '90vw',
                            background: '#fff',
                        }}
                    >
                        <div>
                            <h3 style={{ margin: 0, fontSize: '20px', fontWeight: 600 }}>Запрос на вывод средств</h3>
                            <p style={{ color: '#666', marginTop: '8px', marginBottom: '24px' }}>
                                Укажите контакт и сумму для вывода.
                            </p>

                            <form
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    const formData = new FormData(e.currentTarget);
                                    const contact = formData.get('contact') as string;
                                    const amount = Number(formData.get('amount'));
                                    const comment = formData.get('comment') as string;

                                    if (!contact || !amount || amount <= 0) {
                                        addAlertMessage('Заполните все поля корректно', 'error');
                                        return;
                                    }

                                    const payload: CreateWithdrawalRequest = {
                                        contact,
                                        amount,
                                        comment: comment || undefined,
                                    };

                                    createWithdrawal(payload);
                                }}
                            >
                                <div style={{ marginBottom: '16px' }}>
                                    <label style={{ display: 'block', marginBottom: '6px', fontWeight: 500 }}>
                                        Контакт (email или телефон)*
                                    </label>
                                    <input
                                        name="contact"
                                        required
                                        style={{
                                            width: '100%',
                                            padding: '10px 12px',
                                            border: '1px solid #ccc',
                                            borderRadius: '6px',
                                            fontSize: '14px',
                                        }}
                                    />
                                </div>

                                <div style={{ marginBottom: '16px' }}>
                                    <label style={{ display: 'block', marginBottom: '6px', fontWeight: 500 }}>
                                        Сумма (RUB)*
                                    </label>
                                    <input
                                        name="amount"
                                        type="number"
                                        min="1"
                                        step="1"
                                        required
                                        style={{
                                            width: '100%',
                                            padding: '10px 12px',
                                            border: '1px solid #ccc',
                                            borderRadius: '6px',
                                            fontSize: '14px',
                                        }}
                                    />
                                </div>

                                <div style={{ marginBottom: '24px' }}>
                                    <label style={{ display: 'block', marginBottom: '6px', fontWeight: 500 }}>
                                        Комментарий (необязательно)
                                    </label>
                                    <textarea
                                        name="comment"
                                        rows={3}
                                        style={{
                                            width: '100%',
                                            padding: '10px 12px',
                                            border: '1px solid #ccc',
                                            borderRadius: '6px',
                                            fontSize: '14px',
                                            resize: 'vertical',
                                        }}
                                    />
                                </div>

                                <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                                    <button
                                        type="button"
                                        onClick={() => setIsWithdrawalOpen(false)}
                                        style={{
                                            padding: '8px 16px',
                                            background: '#f1f1f1',
                                            border: 'none',
                                            borderRadius: '6px',
                                            cursor: 'pointer',
                                        }}
                                    >
                                        Отмена
                                    </button>
                                    <button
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
                                    </button>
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