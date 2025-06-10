import React, { lazy, useEffect } from 'react'
import Buyers from 'widgets/buyers'
import Cookies from 'js-cookie';
import { Outlet } from 'react-router';

const LazyLayout = lazy(() => import('../../shared/ui/layout/index3'))
const LazyFooter = lazy(() => import('../../widgets/footer/index'))

const BuyersPage = () => {
	const isAuthApp = Cookies.get('kira_login');

	useEffect(() => {
		if (typeof window === 'undefined') return;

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
				<Buyers />
			</main>
			<LazyFooter />
		</div>
	)
}

export default BuyersPage
