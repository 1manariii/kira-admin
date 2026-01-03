import { SuspenseWrapper } from 'app/providers/suspense';
import { Route } from '../../+types/root';
import UsersPage from 'pages/users';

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

export default function UsersRoute({
    params,
}: Route.ComponentProps) {
    return (
        <SuspenseWrapper>
            <UsersPage />		
        </SuspenseWrapper>
    );
};