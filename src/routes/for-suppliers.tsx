import ForSuppliersPage from 'pages/for-suppliers';
import { Route } from '../+types/root';
import { SuspenseWrapper } from 'app/providers/suspense';

export function meta({ }: Route.MetaArgs) {
    return [
        { title: "KIRA | B2B маркетплейс - площадка для поставщиков и производителей" },
        { name: "description", content: "Разместите прайс-лист компании на портале оптово-розничных поставщиков и производителей России и стран СНГ  KIRA | B2B маркетплейс" },
        { name: "robots", value: 'all' }
    ];
}

export default function ForSuppliers() {
    return (
        <SuspenseWrapper>
            <h1 style={{ color: "#f9f9fb", position: 'absolute', bottom: '100%' }}>Для поставщиков и производителей</h1>
            <ForSuppliersPage />
        </SuspenseWrapper>
    );
}