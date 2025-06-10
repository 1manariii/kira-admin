import { Route } from '../+types/root';
import { SuspenseWrapper } from 'app/providers/suspense';
import Main from 'pages/main';

export function meta({ }: Route.MetaArgs) {
	return [
		{ title: "KIRA | B2B маркетплейс для дистрибьюторов и производителей" },
		{ name: "description", content: "KIRA сервис по поиску оптовых поставщиков, производителей и товаров по оптовым ценам" },
	];
}

export async function loader({ params }: Route.LoaderArgs) {
	return { id: params.id };
}

export default function MainPage({
	params,
}: Route.ComponentProps) {
	return (
		<SuspenseWrapper>
			<Main />		
		</SuspenseWrapper>
	);
};