import { lazy } from 'react';
import { Route } from '../+types/root';
import { SuspenseWrapper } from 'app/providers/suspense';

const LazyNotFound = lazy(() => import('../pages/not-found'))

export default function NotFoundPage() {
    return (
        <SuspenseWrapper>
            <LazyNotFound />
        </SuspenseWrapper>
    );
}