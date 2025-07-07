import { Route } from '../+types/root';
import { SuspenseWrapper } from 'app/providers/suspense';
import Projects from '../pages/projects/index';

export function meta({ }: Route.MetaArgs) {
    return [
        { title: "KIRA | B2B маркетплейс для дистрибьюторов и производителей" },
        { name: "description", content: "KIRA сервис по поиску оптовых поставщиков, производителей и товаров по оптовым ценам" },
        { name: "robots", value: 'noindex' }
    ];
}

export default function SuppliersPage() {
    return (
        <SuspenseWrapper>
            <Projects />
        </SuspenseWrapper>
    );
}