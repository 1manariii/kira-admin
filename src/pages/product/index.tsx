import Cookies from 'js-cookie';
import { useEffect, useLayoutEffect } from 'react';
import { Outlet, useLocation, useParams } from 'react-router';
import { Layout } from '../../shared/ui/layout';
import { setCookie } from '../../shared/utils';
import ProductPage from '../../widgets/products';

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
			<ProductPage />
		</Layout>
	);
};

export default Product;
