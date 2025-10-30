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
import { CloseIconJSX } from 'shared/assets/svg/common';
import { SmartLink } from 'shared/ui/smart-link';
import 'widgets/user-profile/navigation/ProfileNav.scss'
import { useGetUser } from 'features/profile/api';
import { useReferralClientList } from 'features/referral/api';

const MainLanding = () => {
	const navigate = useNavigate();
	const isAuthApp = Cookies.get('kira_access_token');
	console.log('isAuthApp', isAuthApp)
	const { data: clientsData, isLoading, isError, error } = useReferralClientList();
	return (
		<>
			<div className="main-landing__wrapper">
				<div className='main-landing__body'>
					<ReferalNavBar countClientInitial={clientsData?.count}/>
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
			{!isAuthApp && (
					<div className='profile-overlay fixed'>
						<div className='profile-overlay-wrapper'>
							<div className='profile-overlay-content'>
								<p>
									Необходимо
									<SmartLink to='/login'> авторизоваться</SmartLink>
								</p>
							</div>
							<div className='profile-overlay-close'>
								<p>
									<button onClick={() => navigate(-1)}>
										<CloseIconJSX />
									</button>
								</p>
							</div>
						</div>
					</div>
				)}
		</>
	);
};


export default MainLanding;