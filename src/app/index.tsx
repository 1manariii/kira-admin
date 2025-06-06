import { useEffect } from 'react';
import { RouterProvider } from 'react-router';
import './styles/App.scss';
import './styles/index.scss';
import './styles/variables.css';
import { AuthProvider } from '../services/AuthContext';
import { MainProvider } from './providers';
import { getSubDomain } from '../shared/hooks/subDomain';
import { DomainTransitionProvider } from '../shared/ui/transition-loader';

export const App = () => {
	const router = getSubDomain();

	return (
		<DomainTransitionProvider>
			<MainProvider>
				<AuthProvider>
					<RouterProvider router={router} />
				</AuthProvider>
			</MainProvider>
		</DomainTransitionProvider>
	);
};
