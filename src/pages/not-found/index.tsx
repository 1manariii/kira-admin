import { Outlet } from 'react-router';
import Layout from '../../shared/ui/layout';
import { NotFoundPreview } from '../../widgets/not-found';
import { Route } from '../../+types/root';

export function loader() {
	throw new Response("Page not found", { status: 404 });
}

export function meta({ }: Route.MetaArgs) {
	return [
		{ title: "404 - Страница не найдена" },
		{ name: "description", content: "404 - Страница не найдена" },
	];
}


const NotFound = () => {
	return (
		<Layout>
			<Outlet />
			<NotFoundPreview />
		</Layout>
	);
};

export default NotFound;
