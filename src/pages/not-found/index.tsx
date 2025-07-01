import { Outlet } from 'react-router';
import { lazy, useEffect } from 'react';
import Cookies from 'js-cookie';
import { NotFoundPreview } from 'widgets/not-found';

// Убедитесь, что эти файлы используют export default
const LazyLayout = lazy(() => import('../../shared/ui/layout/index3'))
const LazyFooter = lazy(() => import('../../widgets/footer'));

const NotFound = () => {
	const isAuthApp = Cookies.get('kira_login');

	useEffect(() => {
		const appNode = window.document.querySelector('.App');
		if (appNode) {
			appNode.classList.add('visible');
		}

		return () => {
			if (appNode) {
				appNode.classList.remove('visible');
			}
		};
	}, []);

	return (
		<div className="App">
			<LazyLayout isBanner={!isAuthApp} />
			<Outlet />
			<main>
				<NotFoundPreview />
			</main>
			<LazyFooter />
		</div>
	);
};

export default NotFound;

export function meta() {
	return [
		{ title: '404 - Страница не найдена' },
		{ name: 'description', content: 'Страница не найдена' },
	];
}