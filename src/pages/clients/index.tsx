import Cookies from 'js-cookie';
import { lazy, useEffect } from 'react';
import { Outlet } from 'react-router';
import ClientsLanding from 'widgets/clients/ClientsLanding';

const LazyLayout = lazy(() => import('shared/ui/layout/index3'))
const LazyFooter = lazy(() => import('widgets/footer/index'))

const Clients = () => {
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
            <LazyLayout isBanner={!isAuthApp} isOtherDomain={true} />
            <Outlet />
            <main>
                <ClientsLanding />
            </main>
            <LazyFooter isOtherDomain={true} />
        </div>
    );
};

export default Clients;
