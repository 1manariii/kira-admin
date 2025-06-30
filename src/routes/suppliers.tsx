import { lazy } from 'react';
import { Route } from '../+types/root';
import { SuspenseWrapper } from 'app/providers/suspense';
import '../widgets/products/ProductPage.scss'
import Suppliers from 'widgets/suppliers';

export function meta({ }: Route.MetaArgs) {
    return [
        { title: "Каталог поставщиков на KIRA | B2B маркетплейс" },
        { name: "description", content: "Каталог поставщиков на портале KIRA. Найти поставщика для оптовых закупок для бизнеса на портале KIRA" },
    ];
}

export default function SuppliersPage() {
    return (
        <SuspenseWrapper>
            <Suppliers />
        </SuspenseWrapper>
    );
}