import { Route } from '../+types/root';
import { SuspenseWrapper } from 'app/providers/suspense';
import BuyersPage from '../pages/buyers/index';

export function meta({ }: Route.MetaArgs) {
    return [
        { title: "KIRA | B2B маркетплейс - информация для покупателей" },
        { name: "description", content: "Ищите дистрибьюторов и оптовых поставщиков? Лучшие предложения от дистрибьюторов и оптовых поставщиков России и стран СНГ  KIRA | B2B маркетплейс" },
        { name: "robots", value: 'all' }
    ];
}

export default function ForBuyersPage() {
    return (
        <SuspenseWrapper>
            <h1 style={{ color: "#f9f9fb", position: 'absolute', bottom: '100%' }}>Для покупателей</h1>
            <BuyersPage />
        </SuspenseWrapper>
    );
}