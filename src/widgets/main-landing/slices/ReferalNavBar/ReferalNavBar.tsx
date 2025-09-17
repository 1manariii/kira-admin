import { FC, useState } from "react";
import { useLocation } from "react-router";
import { Button } from "shared/ui/form/button";
import { LinkJSX } from "shared/assets/svg/main/icons";
import './ReferalNavBar.scss';
import { Input } from "shared/ui/form/input";
import { useForm } from "react-hook-form"; // 👈 setValue — внутри useForm, не импортится отдельно
import ClipIcon from "assets/ClipIcon";
import { useReferralUrl } from "features/profile/api"; // 👈 Ваш кастомный хук

const ReferalNavBar: FC = () => {
    const location = useLocation();
    const { control, getValues, setValue } = useForm({
        defaultValues: {
            referalLink: "", // начальное значение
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
                    <Button>Вывести средства</Button>
                </div>
            </div>
        </div>
    );
};

export default ReferalNavBar;