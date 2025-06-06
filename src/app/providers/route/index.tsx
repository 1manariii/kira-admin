import RecoveryPass from '../../../features/auth/ui/recovery';
import SourcesStatistics from '../../../features/statistics/ui/sources-statistics';
import AccountPage from '../../../pages/account';
import ProfilePage from '../../../pages/account/profile';
import BuyersPage from '../../../pages/buyers';
import ForPartnersPage from '../../../pages/for-partners';
import ForSuppliersPage from '../../../pages/for-suppliers';
import LoginPage from '../../../pages/login';
import Main from '../../../pages/main';
import NotFound from '../../../pages/not-found';
import PrivacyPolicy from '../../../pages/privacy_policy';
import Product from '../../../pages/product';
import Projects from '../../../pages/projects';
import ProjectsDetail from '../../../pages/projects/[id]';
import RegisterPage from '../../../pages/register';
import Report from '../../../pages/report';
import ReportStatus from '../../../pages/report-status';
import SuppliersPage from '../../../pages/suppliers';
import SupplierPage from '../../../pages/suppliers/[id]';
import Term from '../../../pages/term';
import VpnPage from '../../../pages/vpn';
import { createBrowserRouter } from 'react-router';
import { Layout } from '../../../shared/ui/layout';
import ProfileChat from '../../../widgets/chat/profile-chat';
import ProfileEmployees from '../../../widgets/user-profile/employees';
import ProfileHelp from '../../../widgets/user-profile/help';
import BecomePartners from '../../../widgets/user-profile/partner';
import ProfilePassChange from '../../../widgets/user-profile/pass-change';
import RequestSuppliers from '../../../widgets/user-profile/request-suppliers';
import BecomeSupplier from '../../../widgets/user-profile/supplier';
import ProfileTariffs from '../../../widgets/user-profile/tarrifs';
import ProtectedRoute from '../protected-route';
import { SuspenseWrapper } from '../suspense';

export const routerMain = createBrowserRouter([
	{
		path: '/',
		element: (
			<SuspenseWrapper>
				<Main />
			</SuspenseWrapper>
		),
		errorElement: <NotFound />
	},
	{
		path: '/main',
		element: (
			<SuspenseWrapper>
				<Main />
			</SuspenseWrapper>
		),
		errorElement: <NotFound />
	},
	{
		path: '/ref/:id',

		element: (
			<SuspenseWrapper>
				<Main />
			</SuspenseWrapper>
		),
		errorElement: <NotFound />
	},
	{
		path: 'search',
		element: (
			<SuspenseWrapper>
				<Product />
			</SuspenseWrapper>
		)
	},
	{
		path: 'report',
		element: (
			<SuspenseWrapper>
				<Report />
			</SuspenseWrapper>
		)
	},
	{
		path: 'order',
		element: (
			<SuspenseWrapper>
				<ReportStatus isTariff />
			</SuspenseWrapper>
		)
	},

	{
		path: '/account',
		element: (
			<SuspenseWrapper>
				<ProtectedRoute>
					<AccountPage />
				</ProtectedRoute>
			</SuspenseWrapper>
		),
		children: [
			{
				path: 'profile',
				element: (
					<SuspenseWrapper>
						<ProfilePage />
					</SuspenseWrapper>
				)
			},
			{
				path: 'tariffs',
				element: (
					<SuspenseWrapper>
						<ProfileTariffs />
					</SuspenseWrapper>
				)
			},
			{
				path: 'employees',
				element: (
					<SuspenseWrapper>
						<ProfileEmployees />
					</SuspenseWrapper>
				)
			},
			{
				path: 'password-change/*',
				element: (
					<SuspenseWrapper>
						<ProfilePassChange />
					</SuspenseWrapper>
				)
			},
			{
				path: 'help',
				element: (
					<SuspenseWrapper>
						<ProfileHelp />
					</SuspenseWrapper>
				)
			},
			{
				path: 'chat',
				element: (
					<SuspenseWrapper>
						<ProfileChat />
					</SuspenseWrapper>
				)
			},
			{
				path: 'agent',
				element: (
					<SuspenseWrapper>
						<BecomePartners />
					</SuspenseWrapper>
				)
			},
			{
				path: 'supplier',
				element: (
					<SuspenseWrapper>
						<BecomeSupplier />
					</SuspenseWrapper>
				)
			},
			{
				path: 'sources-statistics',
				element: (
					<SuspenseWrapper>
						<SourcesStatistics />
					</SuspenseWrapper>
				)
			},
			{
				path: 'request-suppliers',
				element: (
					<SuspenseWrapper>
						<RequestSuppliers />
					</SuspenseWrapper>
				)
			}
		]
	},
	{
		path: '/projects/',
		children: [
			{
				index: true,
				element: (
					<SuspenseWrapper>
						<Projects />
					</SuspenseWrapper>
				)
			},
			{
				path: ':id',
				element: (
					<SuspenseWrapper>
						<ProjectsDetail />
					</SuspenseWrapper>
				)
			}
		]
	},

	{
		path: 'order',
		element: <ReportStatus />
	},
	// {
	// 	path: '/vpn',
	// 	element: (
	// 		<SuspenseWrapper>
	// 			<VpnPage />
	// 		</SuspenseWrapper>
	// 	)
	// },

	{
		path: '/for-suppliers',
		element: (
			<SuspenseWrapper>
				<ForSuppliersPage />
			</SuspenseWrapper>
		)
	},
	{
		path: '/for-agent',
		element: (
			<SuspenseWrapper>
				<ForPartnersPage />
			</SuspenseWrapper>
		)
	},
	{
		path: '/for-buyers',
		element: (
			<SuspenseWrapper>
				<BuyersPage />
			</SuspenseWrapper>
		)
	},

	{
		path: '/suppliers',
		children: [
			{
				index: true,
				element: (
					<SuspenseWrapper>
						<SuppliersPage />
					</SuspenseWrapper>
				)
			},
			{
				path: ':name',
				element: (
					<SuspenseWrapper>
						<SupplierPage />
					</SuspenseWrapper>
				)
			}
		]
	},
	{
		path: '/agents',
		children: [
			{
				index: true,
				element: (
					<SuspenseWrapper>
						<SuppliersPage isPartner />
					</SuspenseWrapper>
				)
			},
			{
				path: ':name',
				element: (
					<SuspenseWrapper>
						<SupplierPage />
					</SuspenseWrapper>
				)
			}
		]
	},

	{
		path: '/terms_of_use',
		element: (
			<SuspenseWrapper>
				<Term />
			</SuspenseWrapper>
		)
	},
	{
		path: '/privacy_policy',
		element: (
			<SuspenseWrapper>
				<PrivacyPolicy />
			</SuspenseWrapper>
		)
	},
	{
		path: '*',
		element: (
			<SuspenseWrapper>
				<NotFound />
			</SuspenseWrapper>
		)
	},
]);
