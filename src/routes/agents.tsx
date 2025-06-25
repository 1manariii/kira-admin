import { lazy } from 'react';
import { Route } from '../+types/root';
import { SuspenseWrapper } from 'app/providers/suspense';

export function meta({ }: Route.MetaArgs) {
    return [
        { title: "Каталог агентов на KIRA | B2B маркетплейс" },
        { name: "description", content: "Каталог агентов России. Посреднические услуги от поставщика к покупателю. Содействие в логистике и доставке." },
    ];
}
const LazyAgents = lazy(() => import('../pages/suppliers/index'))

export default function AgentsPage() {
    return (
        <SuspenseWrapper>
            <LazyAgents isPartner />
        </SuspenseWrapper>
    );
}