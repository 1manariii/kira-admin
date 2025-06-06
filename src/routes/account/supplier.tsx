import { lazy } from 'react';
import { Route } from '../../+types/root';
import { SuspenseWrapper } from 'app/providers/suspense';

export function meta({ }: Route.MetaArgs) {
    return [
        { title: "Все поставщики | B2B Сервис для дистрибьюторов и оптовых поставщиков" },
        { name: "description", content: "KIRA сервис по поиску оптовых поставщиков, производителей и товаров по оптовым ценам" },
    ];
}
const LazySupplier = lazy(() => import('pages/account/supplier/index'))

export default function SupplierPage() {
    return (
        <SuspenseWrapper>
            <LazySupplier />
        </SuspenseWrapper>
    );
}