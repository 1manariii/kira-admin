import { lazy, useContext, useEffect } from 'react';
import CommonContext from 'services/AuthContext';
import { AdminLayout } from 'shared/ui/admin-layout';
import CompaniesLanding from 'widgets/company/main/CompaniesLanding';

const LazyLayout = lazy(() => import('shared/ui/layout/index3'))

const CompaniesPage = () => {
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

    useEffect(() => {
        if (isAuthApp === false) {
            window.location.href = window.location.href.includes('test') ? 'https://kiratest.ru' : 'https://kira.pw';
        }
    }, [isAuthApp]);
    return (
        <div className="App">
            <LazyLayout isBanner={!isAuthApp} isOtherDomain={true} />
            <AdminLayout isAuthApp={isAuthApp}>
                <CompaniesLanding />
            </AdminLayout>
        </div>
    );
};

export default CompaniesPage;
