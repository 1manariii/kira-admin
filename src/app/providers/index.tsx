import { FC, PropsWithChildren } from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { QueryClientProvider } from './react-query';

export const MainProvider: FC<PropsWithChildren> = ({ children }) => {
	return (
		<>
			<ToastContainer className={'toast-info'} />

			{/* <PopupUtils /> */}
			<QueryClientProvider>{children}</QueryClientProvider>
		</>
	);
};
