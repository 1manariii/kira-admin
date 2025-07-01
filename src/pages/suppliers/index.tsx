import Cookies from 'js-cookie';
import { FC, lazy, useEffect, useState } from 'react';
import Layout from '../../shared/ui/layout';
import { ScrollRestoration } from '../../shared/utils/component';
import Suppliers from '../../widgets/suppliers';
import { Outlet } from 'react-router';

interface IProps {
	isPartner?: boolean;
}

const LazyLayout = lazy(() => import('shared/ui/layout/index3'))
const LazyFooter = lazy(() => import('widgets/footer/index'))

const SuppliersPage: FC<IProps> = ({ isPartner }) => {
	const [savedScrollPosition, setSavedScrollPosition] = useState('')
	const isAuthApp = Cookies.get('kira_login');

	useEffect(() => {
		const appNode = window.document.querySelector('.App');
		setSavedScrollPosition(() => localStorage.getItem('scrollPosition') || '')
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
			<LazyLayout isBanner={!isAuthApp} noScrollUp={!!savedScrollPosition} />
			<Outlet />
			<ScrollRestoration />
			<main>
				<Suppliers isPartner={isPartner} />
			</main>
			<LazyFooter />
		</div>
	);
};

export default SuppliersPage;
