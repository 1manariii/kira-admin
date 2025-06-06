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
  return { id: params.id };
}

const LazyProjectsDetail = lazy(() => import('../pages/projects/[id]/index'))

export default function ProjectsDetailPage({
  params,
}: Route.ComponentProps) {
    return (
        <SuspenseWrapper>
            <LazyProjectsDetail id={params.id as string} />
        </SuspenseWrapper>
    );
}