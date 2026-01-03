import { lazy, useContext, useEffect } from 'react';
import CommonContext from 'services/AuthContext';
import { AdminLayout } from 'shared/ui/admin-layout';
import TypesCompanyLanding from 'widgets/type-company/main/TypesCompanyLanding';

const LazyLayout = lazy(() => import('shared/ui/layout/index3'))

const TypesCompanyPage = () => {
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
                <TypesCompanyLanding />
            </AdminLayout>
        </div>
    );
};

export default TypesCompanyPage;
