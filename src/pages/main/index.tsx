import { lazy, useContext, useEffect } from 'react';
import CommonContext from 'services/AuthContext';
import { AdminLayout } from 'shared/ui/admin-layout';
import MainLanding from 'widgets/main-landing/MainLanding';

const LazyLayout = lazy(() => import('shared/ui/layout/index3'))

const MainPage = () => {
	const { authState: isAuthApp } = useContext(CommonContext);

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
				<MainLanding />
			</AdminLayout>
		</div>
	);
};

export default MainPage;
