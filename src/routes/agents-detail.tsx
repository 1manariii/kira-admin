import { Route } from '../+types/root';
import { SuspenseWrapper } from 'app/providers/suspense';
import SupplierPage from '../pages/suppliers/[id]/index';

export function meta({ }: Route.MetaArgs) {
    return [
        { title: "KIRA | B2B маркетплейс для дистрибьюторов и производителей" },
        { name: "description", content: "KIRA сервис по поиску оптовых поставщиков, производителей и товаров по оптовым ценам" },
        { name: "robots", value: 'all' }
    ];
}

export async function loader({ params }: Route.LoaderArgs) {
  return { name: params.name };
}

export default function AgentsDetailPage({
  params,
}: Route.ComponentProps) {
    return (
        <SuspenseWrapper>
            <SupplierPage name={params.name as string} />
        </SuspenseWrapper>
    );
}