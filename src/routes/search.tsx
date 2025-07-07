import { Route } from '../+types/root';
import { SuspenseWrapper } from 'app/providers/suspense';
import Product from 'pages/product';


export function meta({ }: Route.MetaArgs) {
	return [
		{ title: "Поиск товара - KIRA | B2B маркетплейс - портал поставщиков" },
		{ name: "description", content: "Найти товар от поставщика напрямую по выгодным ценам. Оптовые и розничные предложения на портале KIRA" },
		{ name: 'rel', value: 'canonical' },
		{ name: "robots", value: 'all' }
	];
}

export default function ProductPage() {
	return (
		<SuspenseWrapper>
			<h1 style={{color: "#f9f9fb", position: 'absolute', bottom: '100%'}}>Поиск товара</h1>
			<Product />
		</SuspenseWrapper>
	);
};
