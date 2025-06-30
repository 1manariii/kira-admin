import { Route } from '../+types/root';
import { SuspenseWrapper } from 'app/providers/suspense';
import SuppliersPage from '../pages/suppliers/index';

export function meta({ }: Route.MetaArgs) {
    return [
        { title: "Каталог агентов на KIRA | B2B маркетплейс" },
        { name: "description", content: "Каталог агентов России. Посреднические услуги от поставщика к покупателю. Содействие в логистике и доставке." },
    ];
}

export default function AgentsPage() {
    return (
        <SuspenseWrapper>
            <SuppliersPage isPartner />
        </SuspenseWrapper>
    );
}