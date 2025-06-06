import { Outlet, useNavigate } from 'react-router';
import { KiraVpnJSX } from '../../shared/assets/svg/common';
import { Layout } from '../../shared/ui/layout';
import VpnLanding from '../../widgets/vpn-landing';

const VpnPage = () => {
	const navigate = useNavigate();

	return (
		<Layout
			isOtherDomain
			logo={
				<KiraVpnJSX
					onClick={() => {
						navigate('/');
					}}
				/>
			}
		>
			<Outlet />
			<VpnLanding />
		</Layout>
	);
};

export default VpnPage;
