import { useNavigate } from 'react-router';
import Cookies from 'js-cookie';
import './MainLanding.scss'
import { ReferalNavBar, ReferalStatistics } from './slices';
import BasicBarChart from 'shared/ui/bar-chart';
import BasicLineChart from 'shared/ui/line-chart';
import BasicPieChart from 'shared/ui/pie-chart';
import RegistrationConversion from 'shared/ui/reg-conversion';
import TariffAndDurationSelection from 'shared/ui/tariff-and-duration';
import TransactionHistory from 'shared/ui/transaction-history';

const MainLanding = () => {
	const navigate = useNavigate();
	const token = Cookies.get('kira_access_token');

	return (
		<div className="main-landing__wrapper">
			<div className='main-landing__body'>
				<ReferalNavBar />
				<ReferalStatistics />
				<div className='main-landing__charts container'>
					<BasicLineChart />
					<BasicBarChart />
					<BasicPieChart />
					<RegistrationConversion />
					<TariffAndDurationSelection />
					<TransactionHistory />
				</div>
			</div>
		</div>
	);
};


export default MainLanding;