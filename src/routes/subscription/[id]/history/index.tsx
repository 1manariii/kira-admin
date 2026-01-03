
import { SuspenseWrapper } from 'app/providers/suspense';
import { Route } from '../../../../+types/root';
import SubscriptionDetailHistoryPage from 'pages/subscription/[id]/history';

export function meta({ }: Route.MetaArgs) {
    return [
        { title: "KIRA | AdminPanel" },
        { name: "description", content: "KIRA - B2B маркетплейс для бизнеса. На портале представлены поставщики и производители со всей России и СНГ. Размещайте компанию в каталоге и оставляйте заявки на закупку." },
        { name: "robots", value: 'all' }
    ];
}

export async function loader({ params }: Route.LoaderArgs) {
    // @ts-ignore
    return { id: params.id };
}

export default function SubscriptionDetailHistoryRoute({
    params,
}: Route.ComponentProps) {
    console.log(params)
    return (
        <SuspenseWrapper>
            <SubscriptionDetailHistoryPage />	
        </SuspenseWrapper>
    );
};