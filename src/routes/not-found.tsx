import { SuspenseWrapper } from 'app/providers/suspense';
import NotFound from '../pages/not-found';

export default function NotFoundPage() {
    return (
        <SuspenseWrapper>
            <NotFound />
        </SuspenseWrapper>
    );
}