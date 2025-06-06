import { Outlet, useNavigate } from 'react-router';
import { KiraDosieJSX } from '../../shared/assets/svg/common';
import { Layout } from '../../shared/ui/layout';
import ReportPage from '../../widgets/reports';

const Report = () => {
	const navigate = useNavigate();

	return (
		<Layout
			isOtherDomain
			logo={
				<KiraDosieJSX
					onClick={() => {
						navigate('/');
					}}
				/>
			}
		>
			<Outlet />
			<ReportPage />
		</Layout>
	);
};

export default Report;
