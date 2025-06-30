import Cookies from 'js-cookie';
import { lazy, useEffect, useLayoutEffect } from 'react';
import { Outlet, useLocation, useParams } from 'react-router';
import { setCookie } from '../../shared/utils';
import ProductPage from '../../widgets/products';

const LazyLayout = lazy(() => import('shared/ui/layout/index3'))
const LazyFooter = lazy(() => import('widgets/footer/index'))

const Product = () => {
	const refId = Cookies.get('ref_id');
	const isAuthApp = Cookies.get('kira_login');
	const location = useLocation();
	const params = useParams();

	useEffect(() => {
		if (params.id && params.id !== refId && location.pathname.includes('ref')) {
			setCookie('ref_id', params.id, 30);
		}
	}, [params.id]);

	useEffect(() => {
		const appNode = window.document.querySelector('.App');
		appNode!.classList.add('visible');

		return () => {
			appNode!.classList.remove('visible');
		};
	}, []);

	return (
		<div className="App">
			<LazyLayout isBanner={!isAuthApp} />
			<Outlet />
			<main>
				<ProductPage />
			</main>
			<LazyFooter />
		</div>
	);
};

export default Product;
