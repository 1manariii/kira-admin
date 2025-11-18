import { useNavigate } from 'react-router';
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
import { FC } from 'react';

import './MainLanding.scss'

interface IProps {
	isAuthApp: boolean;
}

const MainLanding: FC<IProps> = ({ isAuthApp }) => {
	const navigate = useNavigate();
	return (
		<>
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
			{!isAuthApp && (
				<div className='profile-overlay fixed'>
					<div className='profile-overlay-wrapper'>
						<div className='profile-overlay-content'>
							<p>
								Необходимо
								{typeof window !== 'undefined' ? (
									<SmartLink to={`/login?redirect_uri=partner`}> авторизоваться</SmartLink>
								) : (
									<a href='https://id.kira.pw/login?redirect_uri=partner'> авторизоваться</a>
								)}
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