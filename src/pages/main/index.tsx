import Cookies from 'js-cookie';
import { useLayoutEffect } from 'react';
import { Outlet } from 'react-router';
import { Layout } from '../../shared/ui/layout';
import { MainLanding } from '../../widgets/main-landing';

const Main = () => {
	const isAuthApp = Cookies.get('kira_login');

	useLayoutEffect(() => {
		const appNode = window.document.querySelector('.App');
		appNode!.classList.add('visible');

		return () => {
			appNode!.classList.remove('visible');
		};
	}, []);

	return (
		<Layout isBanner={!isAuthApp}>
			<Outlet />
			<MainLanding />
		</Layout>
	);
};

export default Main;
