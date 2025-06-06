import { lazy } from 'react';
import { Route } from '../+types/root';
import { SuspenseWrapper } from 'app/providers/suspense';

export function meta({ }: Route.MetaArgs) {
    return [
        { title: "KIRA | B2B маркетплейс для дистрибьюторов и производителей" },
        { name: "description", content: "KIRA сервис по поиску оптовых поставщиков, производителей и товаров по оптовым ценам" },
    ];
}

export async function loader({ params }: Route.LoaderArgs) {
  return { name: params.name };
}

const LazyAgentsDetail = lazy(() => import('../pages/suppliers/[id]/index'))

export default function AgentsDetailPage({
  params,
}: Route.ComponentProps) {
    return (
        <SuspenseWrapper>
            <LazyAgentsDetail name={params.name as string} />
        </SuspenseWrapper>
    );
}