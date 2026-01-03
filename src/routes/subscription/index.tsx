import { SuspenseWrapper } from 'app/providers/suspense';
import CompaniesPage from 'pages/companies';
import { Route } from '../../+types/root';
import TypesCompanyPage from 'pages/types-company';
import SubscriptionPage from 'pages/subscription';

export function meta({ }: Route.MetaArgs) {
    return [
        { title: "KIRA | B2B маркетплейс - портал поставщиков и производителей" },
        { name: "description", content: "KIRA - B2B маркетплейс для бизнеса. На портале представлены поставщики и производители со всей России и СНГ. Размещайте компанию в каталоге и оставляйте заявки на закупку." },
        { name: "robots", value: 'all' }
    ];
}

export async function loader({ params }: Route.LoaderArgs) {
    // @ts-ignore
    return { id: params.id };
}

export default function SubscriptionRoute({
    params,
}: Route.ComponentProps) {
    return (
        <SuspenseWrapper>
            <SubscriptionPage />		
        </SuspenseWrapper>
    );
};