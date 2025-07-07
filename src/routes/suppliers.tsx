import { Route } from '../+types/root';
import { SuspenseWrapper } from 'app/providers/suspense';
import SuppliersPage from 'pages/suppliers';
import 'widgets/products/ProductPage.scss'

export function meta({ }: Route.MetaArgs) {
    return [
        { title: "Каталог поставщиков на KIRA | B2B маркетплейс" },
        { name: "description", content: "Каталог поставщиков на портале KIRA. Найти поставщика для оптовых закупок для бизнеса на портале KIRA" },
        { name: 'rel', value: 'canonical' },
        { name: "robots", value: 'all' }
    ];
}

export default function Suppliers() {
    return (
        <SuspenseWrapper>
            <h1 style={{ color: "#f9f9fb", position: 'absolute', bottom: '100%' }}>Каталог поставщиков</h1>
            <SuppliersPage />
        </SuspenseWrapper>
    );
}