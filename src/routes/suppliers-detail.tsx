import { Route } from '../+types/root';
import { SuspenseWrapper } from 'app/providers/suspense';
import { lazy, useEffect } from 'react';
import SuppliersDetail from 'widgets/suppliers/[id]';
import Cookies from 'js-cookie';
import { Outlet } from 'react-router';

export function meta({ params }: Route.MetaArgs) {
    return [
        { title: `Поставщик ${params.name} на KIRA | B2B маркетплейс` },
        { name: "description", content: `Предложения поставщика ${params.name} - купить товары оптом, узнать цены и отзывы, контакты` },
        { name: "robots", value: 'all' }
    ];
}

export async function loader({ params }: Route.LoaderArgs) {
    return { name: params.name };
}

const LazyLayout = lazy(() => import('shared/ui/layout/index3'))
const LazyFooter = lazy(() => import('widgets/footer'));


export default function SuppliersDetailPage({
    params,
}: Route.ComponentProps) {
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
        <SuspenseWrapper>
            <div className='App'>
                <LazyLayout isBanner={!isAuthApp} />
                <Outlet />
                <main>
                    <SuppliersDetail name={params.name as string} />
                </main>
                <LazyFooter />
            </div>
        </SuspenseWrapper>
    );
}