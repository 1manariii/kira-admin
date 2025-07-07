import { Route } from '../+types/root';
import { SuspenseWrapper } from 'app/providers/suspense';
import ForAgentsPage from 'pages/for-partners';

export function meta({ }: Route.MetaArgs) {
    return [
        { title: "KIRA | B2B маркетплейс - сервис для агентов и посредников" },
        { name: "description", content: "Разместите предложения по агентскому сопровождению бизнеса на портале поставщиков и производителей России и стран СНГ  KIRA | B2B маркетплейс" },
        { name: "robots", value: 'all' }
    ];
}

export default function ForAgents() {
    return (
        <SuspenseWrapper>
            <h1 style={{ color: "#f9f9fb", position: 'absolute', bottom: '100%' }}>Для агентов</h1>
            <ForAgentsPage />
        </SuspenseWrapper>
    );
}