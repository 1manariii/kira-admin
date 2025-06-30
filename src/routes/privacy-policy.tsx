import { Route } from '../+types/root';
import { SuspenseWrapper } from 'app/providers/suspense';
import PrivacyPolicy from '../pages/privacy_policy/index';

export function meta({ }: Route.MetaArgs) {
    return [
        { title: "Все поставщики | B2B Сервис для дистрибьюторов и оптовых поставщиков" },
        { name: "description", content: "KIRA сервис по поиску оптовых поставщиков, производителей и товаров по оптовым ценам" },
    ];
}

export default function PrivacyPolicyPage() {
    return (
        <SuspenseWrapper>
            <PrivacyPolicy />
        </SuspenseWrapper>
    );
}