import { Route } from '../+types/root';
import { SuspenseWrapper } from 'app/providers/suspense';
import SuppliersPage from '../pages/suppliers/index';

export function meta({ }: Route.MetaArgs) {
    return [
        { title: "Каталог агентов на KIRA | B2B маркетплейс" },
        { name: "description", content: "Каталог агентов России. Посреднические услуги от поставщика к покупателю. Содействие в логистике и доставке." },
        { name: 'rel', value: 'canonical' },
        { name: "robots", value: 'all' }
    ];
}

export default function AgentsPage() {
    return (
        <SuspenseWrapper>
            <h1 style={{ color: "#f9f9fb", position: 'absolute', bottom: '100%' }}>Каталог агентов</h1>
            <SuppliersPage isPartner />
        </SuspenseWrapper>
    );
}