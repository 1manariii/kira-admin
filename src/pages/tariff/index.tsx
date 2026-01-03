import { lazy, useContext, useEffect } from 'react';
import CommonContext from 'services/AuthContext';
import { AdminLayout } from 'shared/ui/admin-layout';
import TariffLanding from 'widgets/tariff/main/TariffLanding';

const LazyLayout = lazy(() => import('shared/ui/layout/index3'))

const TariffPage = () => {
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
                <TariffLanding />
            </AdminLayout>
        </div>
    );
};

export default TariffPage;
