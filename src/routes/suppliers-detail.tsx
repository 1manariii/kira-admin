import { lazy } from 'react';
import { Route } from '../+types/root';
import { SuspenseWrapper } from 'app/providers/suspense';

export function meta({params}: Route.MetaArgs) {
    return [
        { title: `${params.name} | B2B Сервис для дистрибьюторов и оптовых поставщиков` },
        { name: "description", content: "KIRA сервис по поиску оптовых поставщиков, производителей и товаров по оптовым ценам" },
    ];
}

export async function loader({ params }: Route.LoaderArgs) {
  return { name: params.name };
}

const LazySuppliersDetail = lazy(() => import('../pages/suppliers/[id]/index'))

export default function SuppliersDetailPage({
  params,
}: Route.ComponentProps) {
    return (
        <SuspenseWrapper>
            <LazySuppliersDetail name={params.name as string} />
        </SuspenseWrapper>
    );
}