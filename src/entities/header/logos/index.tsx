import clsx from 'clsx';
import Cookies from 'js-cookie';
import { FC, useContext } from 'react';
import CommonContext from '../../../services/AuthContext';
import { useSmartNavigate } from '../../../shared/hooks/useSmartNavigate';
import './Logos.scss';

interface IPropsCab {
	turnProfile: () => void;
	isOtherDomain?: boolean;
}

interface IPropsMenu {
	turnMenu: () => void;
}

interface IPropsSettings {
	turnSettings?: () => void;
}

export const CabLogo: FC<IPropsCab> = ({ turnProfile, isOtherDomain }) => {
	const { authState } = useContext(CommonContext);
	const navigate = useSmartNavigate();

	const isAuthApp = Cookies.get('kira_login');

	const onClick = () => {
		if (authState) return turnProfile();

		const currentHost = window.location.hostname;
		const protocol = window.location.protocol;
		const port = window.location.port ? `:${window.location.port}` : '';

		const isLocalhost =
			currentHost === 'localhost' || currentHost.endsWith('.localhost');
		let baseDomain;

		if (isLocalhost) {
			baseDomain = 'localhost';
		} else {
			const parts = currentHost.split('.');
			baseDomain = parts.slice(-2).join('.');
		}

		const targetHost = `id.${baseDomain}`;
		const targetPath = isAuthApp ? '/register' : '/login/';
		const targetUrl = `${protocol}//${targetHost}${port}${targetPath}`;

		window.location.href = targetUrl;
	};

	return (
		<div className='header-icon' onClick={onClick}>
			<svg
				width='28'
				height='28'
				viewBox='0 0 28 28'
				fill='none'
				xmlns='http://www.w3.org/2000/svg'
				preserveAspectRatio='none'
			>
				<ellipse
					cx='14'
					cy='10.6663'
					rx='3.33333'
					ry='3.33333'
					stroke='#8A7DE7'
					strokeWidth='1.5'
				/>
				<path
					d='M20.6324 22.8886C20.4556 19.6758 19.4719 17.333 14 17.333C8.52805 17.333 7.54438 19.6758 7.36755 22.8886'
					stroke='#8A7DE7'
					strokeWidth='1.5'
					strokeLinecap='round'
				/>
				<path
					d='M8.44435 4.37514C10.0786 3.42975 11.9761 2.88867 13.9999 2.88867C20.1364 2.88867 25.111 7.86329 25.111 13.9998C25.111 20.1363 20.1364 25.1109 13.9999 25.1109C7.86341 25.1109 2.88879 20.1363 2.88879 13.9998C2.88879 11.976 3.42987 10.0785 4.37526 8.44423'
					stroke='#8A7DE7'
					strokeWidth='1.5'
					strokeLinecap='round'
				/>
			</svg>
			<div className={clsx('header-indicator', !!authState && 'active')} />
		</div>
	);
};

export const MenuLogo: FC<IPropsMenu> = ({ turnMenu }) => {
	const { authState } = useContext(CommonContext);

	return (
		<div className='header-icon' onClick={authState ? turnMenu : () => {}}>
			<svg
				width='24'
				height='24'
				viewBox='0 0 24 24'
				fill='none'
				xmlns='http://www.w3.org/2000/svg'
				preserveAspectRatio='none'
			>
				<path
					d='M23 9L10.4286 9M1 9H4.14286'
					stroke='#8A7DE7'
					strokeWidth='1.5'
					strokeLinecap='round'
				/>
				<path
					d='M1 22L13.5714 22M23 22H19.8571'
					stroke='#8A7DE7'
					strokeWidth='1.5'
					strokeLinecap='round'
				/>
				<path
					d='M23 16L1 16'
					stroke='#8A7DE7'
					strokeWidth='1.5'
					strokeLinecap='round'
				/>
				<path
					d='M23 3L1 3'
					stroke='#8A7DE7'
					strokeWidth='1.5'
					strokeLinecap='round'
				/>
			</svg>
		</div>
	);
};

export const SettingsLogo: FC<IPropsSettings> = ({ turnSettings }) => {
	return (
		<div className='header-icon' onClick={turnSettings}>
			<svg
				width='28'
				height='28'
				viewBox='0 0 28 28'
				fill='none'
				xmlns='http://www.w3.org/2000/svg'
				preserveAspectRatio='none'
			>
				<circle
					cx='14.0003'
					cy='14.0003'
					r='3.33333'
					stroke='#8A7DE7'
					strokeWidth='1.5'
				/>
				<path
					d='M4.73491 12.4887C5.25996 12.8186 5.59779 13.3806 5.59779 14.0007C5.59779 14.6208 5.25995 15.1828 4.73491 15.5127C4.37762 15.7371 4.14742 15.9166 3.98364 16.13C3.62485 16.5976 3.46651 17.1886 3.54343 17.7729C3.60113 18.2111 3.85999 18.6595 4.3777 19.5562C4.89541 20.4529 5.15427 20.9012 5.50495 21.1703C5.97253 21.5291 6.56349 21.6875 7.14781 21.6105C7.41452 21.5754 7.68497 21.4658 8.05795 21.2687C8.60626 20.9789 9.26198 20.9673 9.79905 21.2774C10.3361 21.5875 10.6538 22.1611 10.677 22.7808C10.6928 23.2024 10.7331 23.4915 10.836 23.7401C11.0616 24.2846 11.4942 24.7172 12.0387 24.9427C12.4471 25.1119 12.9648 25.1119 14.0002 25.1119C15.0356 25.1119 15.5534 25.1119 15.9617 24.9427C16.5062 24.7172 16.9388 24.2846 17.1644 23.7401C17.2673 23.4915 17.3076 23.2025 17.3234 22.7808C17.3466 22.1611 17.6644 21.5875 18.2014 21.2775C18.7385 20.9674 19.3941 20.979 19.9424 21.2688C20.3154 21.4659 20.5859 21.5755 20.8526 21.6107C21.4369 21.6876 22.0279 21.5292 22.4955 21.1705C22.8461 20.9014 23.105 20.453 23.6227 19.5563C23.8532 19.1571 24.0324 18.8467 24.1654 18.5866M23.2655 15.5128C22.7405 15.1829 22.4026 14.6209 22.4026 14.0009C22.4025 13.3807 22.7404 12.8187 23.2655 12.4887C23.6227 12.2643 23.8529 12.0849 24.0167 11.8714C24.3754 11.4038 24.5338 10.8129 24.4569 10.2286C24.3992 9.79032 24.1403 9.34197 23.6226 8.44526C23.1049 7.54855 22.846 7.1002 22.4953 6.83111C22.0278 6.47233 21.4368 6.31398 20.8525 6.39091C20.5858 6.42602 20.3153 6.53565 19.9423 6.7328C19.394 7.02258 18.7383 7.03414 18.2013 6.72405C17.6643 6.41398 17.3466 5.84043 17.3234 5.22079C17.3076 4.79911 17.2674 4.51003 17.1644 4.26146C16.9388 3.71696 16.5062 3.28435 15.9617 3.0588C15.5534 2.88965 15.0356 2.88965 14.0002 2.88965C12.9648 2.88965 12.4471 2.88965 12.0387 3.05881C11.4942 3.28435 11.0616 3.71696 10.836 4.26146C10.7331 4.51001 10.6928 4.79907 10.677 5.22069C10.6538 5.84038 10.336 6.41399 9.799 6.72405C9.26196 7.03411 8.60631 7.02253 8.05805 6.73276C7.68503 6.5356 7.41455 6.42597 7.14783 6.39085C6.5635 6.31392 5.97254 6.47227 5.50496 6.83106C5.15428 7.10015 4.89542 7.5485 4.37771 8.4452C4.14723 8.84441 3.96805 9.15475 3.83509 9.41491'
					stroke='#8A7DE7'
					strokeWidth='1.5'
					strokeLinecap='round'
				/>
			</svg>
		</div>
	);
};

interface IListLogo {
	isOtherDomain?: boolean;
}

export const ListLogo: FC<IListLogo> = ({ isOtherDomain }) => {
	const navigate = useSmartNavigate();
	const goProjects = () => {
		document.getElementsByTagName('html')[0].classList.remove('hidden');
		document.body.classList.remove('hidden');

		navigate('/projects');
	};
	return (
		<div className='header-icon' onClick={goProjects}>
			<svg
				width='28'
				height='28'
				viewBox='0 0 28 28'
				fill='none'
				xmlns='http://www.w3.org/2000/svg'
				preserveAspectRatio='none'
			>
				<path
					d='M2.88965 6.77778L4.23885 8.44444L9.00076 4'
					stroke='#8A7DE7'
					strokeWidth='1.5'
					strokeLinecap='round'
					strokeLinejoin='round'
				/>
				<path
					d='M2.88965 14.5556L4.23885 16.2223L9.00076 11.7778'
					stroke='#8A7DE7'
					strokeWidth='1.5'
					strokeLinecap='round'
					strokeLinejoin='round'
				/>
				<path
					d='M2.88965 22.3334L4.23885 24.0001L9.00076 19.5557'
					stroke='#8A7DE7'
					strokeWidth='1.5'
					strokeLinecap='round'
					strokeLinejoin='round'
				/>
				<path
					d='M25.1111 14H19.5556M14 14H15.6667'
					stroke='#8A7DE7'
					strokeWidth='1.5'
					strokeLinecap='round'
				/>
				<path
					d='M14 21.7778H19.5556M23.4444 21.7778H25.1111'
					stroke='#8A7DE7'
					strokeWidth='1.5'
					strokeLinecap='round'
				/>
				<path
					d='M25.1111 6.22241L14 6.22241'
					stroke='#8A7DE7'
					strokeWidth='1.5'
					strokeLinecap='round'
				/>
			</svg>
		</div>
	);
};

export const ExcelLogo = () => {
	return (
		<svg
			xmlns='http://www.w3.org/2000/svg'
			width='20'
			height='20'
			viewBox='0 0 20 20'
			fill='none'
			preserveAspectRatio='none'
		>
			<g clip-path='url(#clip0_1_5498)'>
				<path
					d='M10 6.66699L10 13.3337M10 13.3337L12.5 10.8337M10 13.3337L7.5 10.8337'
					stroke='#8A7DE7'
					strokeWidth='1.5'
					strokeLinecap='round'
					strokeLinejoin='round'
				/>
				<path
					d='M5.83317 2.78184C7.05889 2.0728 8.48197 1.66699 9.99984 1.66699C14.6022 1.66699 18.3332 5.39795 18.3332 10.0003C18.3332 14.6027 14.6022 18.3337 9.99984 18.3337C5.39746 18.3337 1.6665 14.6027 1.6665 10.0003C1.6665 8.48246 2.07231 7.05938 2.78136 5.83366'
					stroke='#8A7DE7'
					strokeWidth='1.5'
					strokeLinecap='round'
				/>
			</g>
			<defs>
				<clipPath id='clip0_1_5498'>
					<rect width='20' height='20' fill='white' />
				</clipPath>
			</defs>
		</svg>
	);
};
