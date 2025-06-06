import { lazy } from 'react';
import { Route } from '../../+types/root';
import { SuspenseWrapper } from 'app/providers/suspense';

export function meta({ }: Route.MetaArgs) {
    return [
        { title: "Все поставщики | B2B Сервис для дистрибьюторов и оптовых поставщиков" },
        { name: "description", content: "KIRA сервис по поиску оптовых поставщиков, производителей и товаров по оптовым ценам" },
    ];
}
const LazyChat = lazy(() => import('pages/account/chat/index'))

export default function ChatPage() {
    return (
        <SuspenseWrapper>
            <LazyChat />
        </SuspenseWrapper>
    );
}