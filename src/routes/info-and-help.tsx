import { Route } from '../+types/root';
import { SuspenseWrapper } from 'app/providers/suspense';
import Clients from 'pages/clients';
import InfoAndHelp from 'pages/info-and-help';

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

export default function InfoAndHelpPage({
    params,
}: Route.ComponentProps) {
    return (
        <SuspenseWrapper> 
            <InfoAndHelp />	  	
        </SuspenseWrapper>
    );
};