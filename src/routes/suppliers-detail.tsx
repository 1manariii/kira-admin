import { Route } from '../+types/root';
import { SuspenseWrapper } from 'app/providers/suspense';
import SuppliersDetail from 'widgets/suppliers/[id]';

export function meta({params}: Route.MetaArgs) {
    return [
        { title: `${params.name} | B2B Сервис для дистрибьюторов и оптовых поставщиков` },
        { name: "description", content: "KIRA сервис по поиску оптовых поставщиков, производителей и товаров по оптовым ценам" },
    ];
}

export async function loader({ params }: Route.LoaderArgs) {
  return { name: params.name };
}

export default function SuppliersDetailPage({
  params,
}: Route.ComponentProps) {
    return (
        <SuspenseWrapper>
            <SuppliersDetail name={params.name as string} />
        </SuspenseWrapper>
    );
}