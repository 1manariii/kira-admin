import { FC, PropsWithChildren, Suspense } from 'react';
import { Loader } from '../../../shared/ui/loader';

export const SuspenseWrapper: FC<PropsWithChildren> = ({ children }) => {
	return <Suspense fallback={<Loader isAbsolute/>}>{children}</Suspense>;
};
