import { lazy } from 'react';
import { Route } from '../+types/root';
import { SuspenseWrapper } from 'app/providers/suspense';
import '../widgets/products/ProductPage.scss'

export function meta({ }: Route.MetaArgs) {
    return [
        { title: "KIRA | B2B маркетплейс для дистрибьюторов и производителей" },
        { name: "description", content: "KIRA сервис по поиску оптовых поставщиков, производителей и товаров по оптовым ценам" },
    ];
}
const LazySuppliers = lazy(() => import('../pages/suppliers/index'))

export default function SuppliersPage() {
    return (
        <SuspenseWrapper>
            <LazySuppliers />
        </SuspenseWrapper>
    );
}