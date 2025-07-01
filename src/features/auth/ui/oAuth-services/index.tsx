import { useAuthActions } from '../../api';
import Cookies from 'js-cookie';
import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useAlertMessage, useQueryParams } from '../../../../shared/hooks';
import AuthService from '../../../../shared/services/auth/auth.service';
import { TAuth } from '../../../../shared/services/types';
import { parseUrl, setAllDomainCookie } from '../../../../shared/utils';

const getDomain = () => {
	const { protocol, host } = window.location;
	return `${protocol}//${host}`;
};

const oAuthDataList = [
	{
		state: 'yandex',
		icon: <svg version="1.1" id="Yandex_Logo" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 1080 1080" xmlSpace="preserve">
			<circle fill='#FC3F1D' cx="540" cy="540" r="538.9" />
			<path id="Glyph" fill='#FFFFFF' d="M735,878.3H616.7V293.2H564c-96.6,0-147.2,48.3-147.2,120.4c0,81.8,34.9,119.7,107.1,168l59.5,40.1
	l-171,256.5H285.2l153.9-229c-88.5-63.2-138.3-124.9-138.3-229c0-130.1,90.7-218.6,262.4-218.6h171v676.5H735z" />
		</svg>
		,
		// color: '#F1F2F5'
		color: '#fff'
	},

	{
		state: 'google',
		icon: <svg xmlns="http://www.w3.org/2000/svg" height="24" viewBox="0 0 24 24" width="24">
			<path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
			<path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
			<path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
			<path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
			<path d="M1 1h22v22H1z" fill="none" />
		</svg>
		,
		color: '#fff'
	},
	{
		state: 'vk',
		icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
			<path fillRule="evenodd" clipRule="evenodd" d="M4.2653 4.2653C3 5.5306 3 7.56707 3 11.64V12.36C3 16.4329 3 18.4694 4.2653 19.7347C5.5306 21 7.56706 21 11.64 21H12.36C16.4329 21 18.4694 21 19.7347 19.7347C21 18.4694 21 16.4329 21 12.36V11.64C21 7.56707 21 5.5306 19.7347 4.2653C18.4694 3 16.4329 3 12.36 3H11.64C7.56706 3 5.5306 3 4.2653 4.2653Z" fill="white" />
			<path d="M12.6095 16C8.55576 16 6.09636 13.1823 6 8.5H8.05309C8.1171 11.9395 9.67903 13.397 10.8764 13.6967V8.5H12.8439V11.4683C13.9988 11.3401 15.2076 9.98991 15.614 8.5H17.5505C17.2406 10.3321 15.9246 11.6823 14.9948 12.2392C15.9253 12.6895 17.4225 13.8682 18 16H15.8714C15.4219 14.5749 14.321 13.4712 12.8446 13.3213V16H12.6095Z" fill="#0077FF" />
		</svg>
		,
		color: '#0077FF'
	}
];
export const OAuthServices = () => {
	const params = useQueryParams();
	const { addAlertMessage } = useAlertMessage();
	const navigate = useNavigate();

	const { onGetOAuthUrl } = useAuthActions();
	//TODO
	const redirectUrl = `${getDomain()}/login`;

	const onSendOAuthRequest = async (state: string) => {
		const data = await onGetOAuthUrl.mutateAsync({
			provider: state,
			callback_url: redirectUrl
		});
		const queryParams = parseUrl(data.data).queryParams;
		if (queryParams?.code_verifier) {
			setAllDomainCookie('code_verifier', queryParams?.code_verifier, 1);
			if (localStorage) {
				localStorage.setItem('code_verifier', queryParams?.code_verifier);
			}
		}

		window.location.href = data.data;
	};

	const onLoginOAuth = async () => {
		try {
			const code_verifier =
				Cookies.get('code_verifier') || localStorage.getItem('code_verifier');
			const { scope, authuser, prompt, ...urlParams } = params;
			const data = {
				...urlParams,
				code_verifier,
				redirect_uri: redirectUrl
			} as TAuth.RequestOAuthLogin;
			await AuthService.loginOAuth(data);
			localStorage.removeItem('code_verifier');
			window.location.href = 'https://kira.pw/';
		} catch (error: any) {
			navigate('/login');

			addAlertMessage(error, 'error');
		}
	};

	useEffect(() => {
		if (params.state && params.code) {
			onLoginOAuth();
		}
	}, [params]);

	return (
		<div className='auth-block__or'>
			<div className='auth-block-socials'>
				{oAuthDataList.map(v => {
					return (
						<div
							onClick={() => {
								onSendOAuthRequest(v.state);
							}}
							key={v.state}
							style={{ background: v.color }}
							className={`auth-block-social auth-block-social__item ${v.state}`}
						>
							{v.icon}
						</div>
					);
				})}
			</div>
			<p>или</p>
		</div>
	);
};
