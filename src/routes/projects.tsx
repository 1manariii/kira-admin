import { lazy } from 'react';
import { Route } from '../+types/root';
import { SuspenseWrapper } from 'app/providers/suspense';

export function meta({ }: Route.MetaArgs) {
    return [
        { title: "KIRA | B2B маркетплейс для дистрибьюторов и производителей" },
        { name: "description", content: "KIRA сервис по поиску оптовых поставщиков, производителей и товаров по оптовым ценам" },
    ];
}
const LazyProjects = lazy(() => import('../pages/projects/index'))

export default function SuppliersPage() {
    return (
        <SuspenseWrapper>
            <LazyProjects />
        </SuspenseWrapper>
    );
}