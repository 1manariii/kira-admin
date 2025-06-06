import { lazy } from 'react';
import { Route } from '../+types/root';
import { SuspenseWrapper } from 'app/providers/suspense';

export function meta({ }: Route.MetaArgs) {
	return [
		{ title: "KIRA | B2B маркетплейс для дистрибьюторов и производителей" },
		{ name: "description", content: "KIRA сервис по поиску оптовых поставщиков, производителей и товаров по оптовым ценам" },
	];
}

const LazyProduct = lazy(() => import('../pages/product/index'))

export default function Product() {
	return (
		<SuspenseWrapper>
			<LazyProduct />
		</SuspenseWrapper>
	);
};
