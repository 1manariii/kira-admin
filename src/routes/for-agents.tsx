import { lazy } from 'react';
import { Route } from '../+types/root';
import { SuspenseWrapper } from 'app/providers/suspense';

export function meta({ }: Route.MetaArgs) {
    return [
        { title: "KIRA | B2B маркетплейс - сервис для агентов и посредников" },
        { name: "description", content: "Разместите предложения по агентскому сопровождению бизнеса на портале поставщиков и производителей России и стран СНГ  KIRA | B2B маркетплейс" },
        { name: "robots", value: 'all' }
    ];
}
const LazyForAgents = lazy(() => import('../pages/for-partners/index'))

export default function ForAgentsPage() {
    return (
        <SuspenseWrapper>
            <LazyForAgents />
        </SuspenseWrapper>
    );
}