import { Route } from '../../+types/root';
import { SuspenseWrapper } from 'app/providers/suspense';
import SupplierPage from 'pages/account/supplier/index';

export function meta({ }: Route.MetaArgs) {
    return [
        { title: "Все поставщики | B2B Сервис для дистрибьюторов и оптовых поставщиков" },
        { name: "description", content: "KIRA сервис по поиску оптовых поставщиков, производителей и товаров по оптовым ценам" },
    ];
}

export default function Supplier() {
    return (
        <SuspenseWrapper>
            <SupplierPage />
        </SuspenseWrapper>
    );
}