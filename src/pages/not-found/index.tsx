import { Outlet } from 'react-router';
import { lazy, useContext, useEffect } from 'react';
import Cookies from 'js-cookie';
import { NotFoundPreview } from 'widgets/not-found';
import { AdminLayout } from 'shared/ui/admin-layout';
import CommonContext from 'services/AuthContext';

// Убедитесь, что эти файлы используют export default
const LazyLayout = lazy(() => import('shared/ui/layout/index3'))

const NotFound = () => {
	const { authState: isAuthApp } = useContext(CommonContext);

	useEffect(() => {
		if (isAuthApp === false) {
			window.location.href = window.location.href.includes('test') ? 'https://kiratest.ru' : 'https://kira.pw';
		}
	}, [isAuthApp]);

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
			<LazyLayout isBanner={!isAuthApp} isOtherDomain={true} />
			<AdminLayout isAuthApp={isAuthApp}>
				<NotFoundPreview />
			</AdminLayout>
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