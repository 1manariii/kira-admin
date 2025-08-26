// ReferalNavBar.tsx
import { FC, useState } from "react";
import { useLocation } from "react-router"; // Импорт useLocation
import { Button } from "shared/ui/form/button";
import { LinkJSX } from "shared/assets/svg/main/icons";
import './ReferalNavBar.scss';
import { Input } from "shared/ui/form/input";
import { useForm } from "react-hook-form";
import ClipIcon from "assets/ClipIcon";

const ReferalNavBar: FC = () => {
    const location = useLocation(); // Получаем объект location
    const { control, getValues } = useForm()

    const [isLinkOpen, setIsLinkOpen] = useState(false);
    // Функция для проверки, является ли путь активным
    const isActive = (path: string) => {
        // Для корневого пути используем точное совпадение
        if (path === '/') {
            return location.pathname === '/';
        }
        // Для остальных путей проверяем, начинается ли текущий путь с заданного
        return location.pathname.startsWith(path);
    };

    const toggleLink = () => {
        setIsLinkOpen(prev => {
            const newValue = !prev;
            if (!newValue) return newValue; // Не копируем, если закрываем

            // Копируем ссылку при открытии
            const referalLink = getValues('referalLink'); // Предположим, что getValues доступен
            if (referalLink) {
                navigator.clipboard.writeText(referalLink);
            }
            return newValue;
        });
    };

    return (
        <div className="referal-nav-bar__wrapper">
            <div className="referal-nav-bar__content">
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
                        >
                            {isLinkOpen ? (
                                <ClipIcon />
                            ): (
                                <LinkJSX />
                            )}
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
                                        onClick={(e) => {
                                            const input = e.target as HTMLInputElement;
                                            navigator.clipboard.writeText(input.value);
                                            // Можно добавить toast вместо alert
                                            alert('Ссылка скопирована!');
                                        }}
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
                            Мои клиенты <span className="referal-nav-bar__count">10</span>
                        </a>
                    </li>
                </ul>
                <div className="referal-nav-bar__item">
                    <Button>Вывести средства</Button>
                </div>
            </div>
        </div>
    )
}

export default ReferalNavBar;