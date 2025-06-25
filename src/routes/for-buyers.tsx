import { Route } from '../+types/root';
import { SuspenseWrapper } from 'app/providers/suspense';
import BuyersPage from '../pages/buyers/index';

export function meta({ }: Route.MetaArgs) {
    return [
        { title: "KIRA | B2B маркетплейс - информация для покупателей" },
        { name: "description", content: "Ищите дистрибьюторов и оптовых поставщиков? Лучшие предложения от дистрибьюторов и оптовых поставщиков России и стран СНГ  KIRA | B2B маркетплейс" },
    ];
}

export default function ForBuyersPage() {
    return (
        <SuspenseWrapper>
            <BuyersPage />
        </SuspenseWrapper>
    );
}