// ReferalNavBar.tsx
import { FC } from "react";
import { useLocation } from "react-router"; // Импорт useLocation
import { Button } from "shared/ui/form/button";
import { LinkJSX } from "shared/assets/svg/main/icons";
import './ReferalNavBar.scss';

const ReferalNavBar: FC = () => {
    const location = useLocation(); // Получаем объект location

    // Функция для проверки, является ли путь активным
    const isActive = (path: string) => {
        // Для корневого пути используем точное совпадение
        if (path === '/') {
            return location.pathname === '/';
        }
        // Для остальных путей проверяем, начинается ли текущий путь с заданного
        return location.pathname.startsWith(path);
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
                    <li className="referal-nav-bar__list-item">
                        <a 
                            href="#" 
                            className={`referal-nav-bar__link ${isActive('#') ? 'active' : ''}`}
                        >
                            <LinkJSX />
                            Реферальная ссылка
                        </a>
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