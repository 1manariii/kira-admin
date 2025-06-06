import { lazy } from 'react';
import { Route } from '../../+types/root';
import { SuspenseWrapper } from 'app/providers/suspense';

export function meta({ }: Route.MetaArgs) {
    return [
        { title: "Все поставщики | B2B Сервис для дистрибьюторов и оптовых поставщиков" },
        { name: "description", content: "KIRA сервис по поиску оптовых поставщиков, производителей и товаров по оптовым ценам" },
    ];
}
const LazyPasswordChange = lazy(() => import('pages/account/password-change/index'))

export default function PasswordChangePage() {
    return (
        <SuspenseWrapper>
            <LazyPasswordChange />
        </SuspenseWrapper>
    );
}