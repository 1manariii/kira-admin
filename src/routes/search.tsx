import { lazy } from 'react';
import { Route } from '../+types/root';
import { SuspenseWrapper } from 'app/providers/suspense';

export function meta({ }: Route.MetaArgs) {
	return [
		{ title: "Поиск товара - KIRA | B2B маркетплейс - портал поставщиков" },
		{ name: "description", content: "Найти товар от поставщика напрямую по выгодным ценам. Оптовые и розничные предложения на портале KIRA" },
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
