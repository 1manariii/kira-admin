import { Route } from '../+types/root';
import { SuspenseWrapper } from 'app/providers/suspense';
import SuppliersPage from 'pages/suppliers';
import 'widgets/products/ProductPage.scss'

export function meta({ }: Route.MetaArgs) {
    return [
        { title: "Каталог поставщиков на KIRA | B2B маркетплейс" },
        { name: "description", content: "Каталог поставщиков на портале KIRA. Найти поставщика для оптовых закупок для бизнеса на портале KIRA" },
    ];
}

export default function Suppliers() {
    return (
        <SuspenseWrapper>
            <SuppliersPage />
        </SuspenseWrapper>
    );
}