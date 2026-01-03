import { Outlet, useNavigate } from 'react-router';
import { FC, ReactNode, useEffect, useState } from 'react';
import { CompanyIcon, UserIcon } from 'assets/ProfileLogos';
import { NavItem } from 'widgets/main-landing/slices';
import { SmartLink } from '../smart-link';
import { CloseIconJSX } from 'shared/assets/svg/common';
import ToggleMobNavAdminButton from 'widgets/main-landing/slices/ToggleMobNavAdminButton';
import { ADMIN_NAV_ITEMS } from 'shared/constants/adminNavItems';

import './AdminLayout.scss'; // создадим ниже
import { Breadcrumbs } from '../breadcrumbs';

const NAV_ITEMS = [
    { name: 'Пользователи', to: '/users', icon: <UserIcon /> },
    { name: 'Компании', to: '/companies', icon: <CompanyIcon /> },
    // { name: 'Типы компаний', to: '/company-types', icon: <CompanyIcon /> },
    // { name: 'Запросы на подписку', to: '/subscription-requests', icon: <RequestSuppliersIcon /> },
    // { name: 'Активные подписки', to: '/active-subscriptions', icon: <RequestSuppliersIcon /> },
    // { name: 'Запросы на увеличение количества сотрудников', to: '/staff-increase-requests', icon: <UserAdd /> },
    // { name: 'Реферальные кабинеты', to: '/referral-cabinets' },
    // { name: 'История поступлений реферера', to: '/referral-income-history' },
    // { name: 'История выводов реферера', to: '/referral-withdrawal-history' },
    // { name: 'Приглашённые пользователи', to: '/invited-users' },
    // { name: 'Поставщики', to: '/suppliers' },
    // { name: 'Прайс-листы. История', to: '/price-lists/history' },
    // { name: 'Прайс-листы. URL', to: '/price-lists/url' },
    // { name: 'Прайс-листы. Email', to: '/price-lists/email' },
    // { name: 'Прайс-листы. API', to: '/price-lists/api' },
    // { name: 'Прайс-листы. Соответствие YML', to: '/price-lists/yml-mapping' },
    // { name: 'Прайс-листы. Настройки парсера', to: '/price-lists/parser-settings' },
    // { name: 'Агенты', to: '/agents' },
    // { name: 'Товары', to: '/products' },
    // { name: 'Производители товаров', to: '/manufacturers' },
    // { name: 'Группы производителей', to: '/manufacturer-groups' },
    // { name: 'Отзывы о поставщиках', to: '/supplier-reviews' },
    // { name: 'Жалобы на отзывы', to: '/review-complaints' },
    // { name: 'Запросы на помощь', to: '/support-requests' },
    // { name: 'Тарифы', to: '/tariffs' },
    // { name: 'Возможности тарифов', to: '/tariff-features' },
    // { name: 'Услуги', to: '/services' },
    // { name: 'FAQ', to: '/faq' },
    // { name: 'Страны', to: '/countries' },
    // { name: 'Города', to: '/cities' },
    // { name: 'Языки', to: '/languages' },
    // { name: 'Валюты', to: '/currencies' },
];

interface AdminLayoutProps {
    isAuthApp: boolean;
    children?: ReactNode;
}

export const AdminLayout: FC<AdminLayoutProps> = ({ children, isAuthApp }) => {
    const [isMobile, setIsMobile] = useState(false)
    const navigate = useNavigate();
    const [isShowNav, setIsShowNav] = useState(false);

    const onClickButton = () => {
        if (isMobile) {
            setIsShowNav(isShowNav => !isShowNav);
        }
    };

    useEffect(() => {
        setIsMobile(window.innerWidth < 1000)
    }, [])
    return (
        <>
            <div className="admin-layout__wrapper">
                <div className={`admin-layout__body ${isMobile ? 'mobile' : ''}`}>
                    {isMobile ? (<>
                        <ToggleMobNavAdminButton isShowNav={isShowNav} onClick={onClickButton} />
                        <nav className={isShowNav ? 'show' : ''}>
                            <ul className="admin-layout__nav-list">
                                {ADMIN_NAV_ITEMS.map((item, index) => (
                                    <NavItem key={index} name={item.name} to={item.path} icon={item.icon()} onClick={()=>location.pathname.includes(item.path) && setIsShowNav(false)} />
                                ))}
                            </ul>
                        </nav>
                    </>
                    ) : (
                        <nav className="admin-layout__nav">
                            <ul className="admin-layout__nav-list">
                                {ADMIN_NAV_ITEMS.map((item, index) => (
                                    <NavItem key={index} name={item.name} to={item.path} icon={item.icon()} />
                                ))}
                            </ul>
                        </nav>
                    )}

                    {/* Меняющийся контент */}
                    <main className="admin-layout__content">
                        <Breadcrumbs />
                        {children ? children : <Outlet />} {/* ← Outlet для вложенных маршрутов */}
                    </main>
                </div>
            </div>
        </>
    );
};