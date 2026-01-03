import { FC } from 'react';
import { Link, useLocation, useParams } from 'react-router';
import './style.scss';

interface Breadcrumb {
    label: string;
    path: string;
}

interface BreadcrumbsProps {
    userLabel?: string; // Опциональная метка для пользователя, если известна
    companyLabel?: string;
    typesСompanyLabel?: string;
    subscriptionLabel?: string;
    tariffLabel?: string;
}

export const Breadcrumbs: FC<BreadcrumbsProps> = ({ userLabel, companyLabel, typesСompanyLabel, subscriptionLabel, tariffLabel }) => {
    const location = useLocation();
    const params = useParams();

    // Разбиваем путь на части
    const pathnames = location.pathname.split('/').filter(x => x);

    // Базовые элементы
    const breadcrumbs: Breadcrumb[] = [
        { label: 'Начало', path: '/' },
    ];

    // Добавляем элементы на основе пути
    pathnames.forEach((value, index) => {
        const path = `/${pathnames.slice(0, index + 1).join('/')}`;

        switch (value) {
            case 'companies':
                breadcrumbs.push({ label: 'Компании', path });
                break;
            case 'subscription':
                breadcrumbs.push({ label: 'Подписки', path });
                break;
            case 'types-company':
                breadcrumbs.push({ label: 'Типы компаний', path });
                break;
            case 'users':
                breadcrumbs.push({ label: 'Пользователи', path });
                break;
            case 'history':
                breadcrumbs.push({ label: 'История изменений', path });
                break;
            case 'add':
                breadcrumbs.push({ label: 'Создание сущности', path });
                break;
            case 'tariff':
                breadcrumbs.push({ label: 'Тарифы', path });
                break;
            default:
                // Если это ID пользователя
                if (pathnames[index - 1] === 'users' && !isNaN(Number(value))) {
                    const userEmailOrLabel = userLabel || `Пользователь ${value}`;
                    breadcrumbs.push({ label: userEmailOrLabel, path });
                }
                if (pathnames[index - 1] === 'tariff' && !isNaN(Number(value))) {
                    const tariffEmailOrLabel = tariffLabel || `Тариф ${value}`;
                    breadcrumbs.push({ label: tariffEmailOrLabel, path });
                }
                if (pathnames[index - 1] === 'types-company' && !isNaN(Number(value))) {
                    const typesСompanyEmailOrLabel = typesСompanyLabel || `Тип компании ${value}`;
                    breadcrumbs.push({ label: typesСompanyEmailOrLabel, path });
                }
                if (pathnames[index - 1] === 'companies' && !isNaN(Number(value))) {
                    const companyInnOrLabel = companyLabel || `Компания ${value}`;
                    breadcrumbs.push({ label: companyInnOrLabel, path });
                }
                if (pathnames[index - 1] === 'subscription' && !isNaN(Number(value))) {
                    const subscriptionInnOrLabel = subscriptionLabel || `Подписка ${value}`;
                    breadcrumbs.push({ label: subscriptionInnOrLabel, path });
                }
                break;
        }
    });

    if (breadcrumbs.length <= 1) {
        return null; // Не отображаем, если только "Начало"
    }

    return (
        <nav className="breadcrumbs" aria-label="Breadcrumb">
            <ol className="breadcrumbs__list">
                {breadcrumbs.map((crumb, index) => (
                    <li key={crumb.path} className="breadcrumbs__item">
                        {index === breadcrumbs.length - 1 ? (
                            // Последний элемент - не ссылка
                            <span className="breadcrumbs__link--current">{crumb.label}</span>
                        ) : (
                            <Link to={crumb.path} className="breadcrumbs__link">
                                {crumb.label}
                            </Link>
                        )}
                        {index < breadcrumbs.length - 1 && <span className="breadcrumbs__separator">/</span>}
                    </li>
                ))}
            </ol>
        </nav>
    );
};