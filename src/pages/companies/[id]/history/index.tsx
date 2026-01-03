import { lazy, useContext, useEffect } from 'react';
import CommonContext from 'services/AuthContext';
import { AdminLayout } from 'shared/ui/admin-layout';
import CompanyDetailHistoryLanding from 'widgets/company/history/CompanyDetailHistoryLanding';
import UserDetailHistoryLanding from 'widgets/user/detail-history/UserDetailHistoryLanding';

const LazyLayout = lazy(() => import('shared/ui/layout/index3'))

const CompanyDetailHistoryPage = () => {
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

    useEffect(() => {
        if (isAuthApp === false) {
            window.location.href = window.location.href.includes('test') ? 'https://kiratest.ru' : 'https://kira.pw';
        }
    }, [isAuthApp]);
    return (
        <div className="App">
            <LazyLayout isBanner={!isAuthApp} isOtherDomain={true} />
            <AdminLayout isAuthApp={isAuthApp}>
                <CompanyDetailHistoryLanding />
            </AdminLayout>
        </div>
    );
};

export default CompanyDetailHistoryPage;
