import { useAuthActions } from '../../api';
import { FieldValues, useForm } from 'react-hook-form';
import { Link } from 'react-router';
import { getFullUrlForRoute } from '../../../../shared/hooks/findRouteSubdomain';
import { useSmartNavigate } from '../../../../shared/hooks/useSmartNavigate';
import { useAlertMessage, useQueryParams } from '../../../../shared/hooks';
import { TAuth } from '../../../../shared/services/types/auth.types';
import { FormWrapper } from '../../../../shared/ui/form/form-wrapper';
import { Input } from '../../../../shared/ui/form/input';
import { OAuthServices } from '../oAuth-services';
import Cookies from 'js-cookie';
import './LoginForm.scss';

const LoginForm = () => {
	const params = useQueryParams();

	const methods = useForm<TAuth.Login>({ mode: 'onBlur' });
	const smartNavigate = useSmartNavigate();
	const { onLogin } = useAuthActions();
	const { addAlertMessage } = useAlertMessage();

	const loginSubmit = async (dataForm: FieldValues) => {
		const data = {
			...dataForm
		} as TAuth.Login;
		console.log('Submitting login form with data:', data);
		console.log('Current cookies before login:', {
			kira_login: Cookies.get('kira_login'),
			kira_token: Cookies.get('kira_token')
		});

		try {
			console.log('Calling onLogin.mutateAsync...');
			const response = await onLogin.mutateAsync(data);
			console.log('onLogin.mutateAsync successful! Response:', response);
			console.log('Cookies after login:', {
				kira_login: Cookies.get('kira_login'),
				kira_token: Cookies.get('kira_token'),
				domain: window.location.hostname
			});
			
			// Используем прямой редирект на основной домен
      const mainDomainUrl = getFullUrlForRoute('/');
      console.log('Redirecting to:', mainDomainUrl);
      console.log('Current host:', window.location.hostname);
      console.log('Current protocol:', window.location.protocol);
      
      // Используем прямое перенаправление на новый URL вместо smartNavigate
      window.location.href = mainDomainUrl;
		} catch (error: any) {
			console.error('Login failed:', error);
			addAlertMessage(error, 'error');
		}
	};

	return (
		<div className='auth-container'>
			<div className='auth-block'>
				<div className='auth-block__header'>
					<h1>Вход в личный кабинет</h1>
				</div>
				<OAuthServices />
				<FormWrapper methods={methods} onSubmit={loginSubmit}>
					<Input
						placeholder='Email'
						control={methods.control}
						label='Email'
						required
						name='username'
						error={methods.formState.errors}
						rules={{ required: 'Обязательное поле для заполнения' }}
					/>
					<Input
						placeholder='Пароль'
						control={methods.control}
						label='Пароль'
						required
						isPassword
						name='password'
						error={methods.formState.errors}
						rules={{ required: 'Обязательное поле для заполнения' }}
					/>

					<div className='form-tooltip'>
						<Link className='reset-password' to={'/recovery/'}>
							Восстановить
						</Link>

						<Link className='reset-password' to={'/register/'}>
							Зарегистрироваться?
						</Link>
					</div>

					<button className='btn' type='submit'>
						Вход
					</button>
				</FormWrapper>
			</div>
		</div>
	);
};
export default LoginForm;
