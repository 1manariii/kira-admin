import Cookies from 'js-cookie';
import { lazy, useContext, useEffect } from 'react';
import { Outlet } from 'react-router';
import CommonContext from 'services/AuthContext';
import InfoAndHelpLanding from 'widgets/info-and-help/InfoAndHelpPage';

const LazyLayout = lazy(() => import('shared/ui/layout/index3'))
const LazyFooter = lazy(() => import('widgets/footer/index'))

const InfoAndHelp = () => {
    const {authState: isAuthApp} = useContext(CommonContext);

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
                <InfoAndHelpLanding isAuthApp={isAuthApp} />
            </main>
            <LazyFooter isOtherDomain={true} />
        </div>
    );
};

export default InfoAndHelp;
