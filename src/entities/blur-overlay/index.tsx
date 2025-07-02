import clsx from 'clsx';
import { FC, useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { useAlertMessage } from '../../shared/hooks';
import { useSmartNavigate } from '../../shared/hooks/useSmartNavigate';
import { SmartLink } from '../../shared/ui/smart-link';
import 'widgets/user-profile/navigation/ProfileNav.scss'

interface IProps {
	error: any;
	isWindow?: boolean;
	listData?: string[];
}

export const BlurOverlay: FC<IProps> = ({ error, isWindow, listData }) => {
	const [errorKey, setErrorKey] = useState<string>('');
	const { getMessageError } = useAlertMessage();
	const standardNavigate = useNavigate();
	const smartNavigate = useSmartNavigate();

	useEffect(() => {
		getMessageError(error).then(v => {
			setErrorKey(v);
		});
	}, [error]);

	const errorNavigation = {
		'Пользователь не подтверждён': {
			message: 'Пользователь не подтверждён. Подтвердите email в разделе ',
			link: '/account/profile',
			linkMessage: 'Профиль'
		},
		'Пользователь не подтвержден': {
			message: 'Пользователь не подтверждён. Подтвердите email в разделе ',
			link: '/account/profile',
			linkMessage: 'Профиль'
		},

		'Ваш email адрес не подтверждён': {
			message: 'Пользователь не подтверждён. Подтвердите email в разделе ',
			link: '/account/profile',
			linkMessage: 'Профиль'
		},
		'Ваш Email адрес не подтверждён': {
			message: 'Пользователь не подтверждён. Подтвердите email в разделе ',
			link: '/account/profile',
			linkMessage: 'Профиль'
		},
		'Ваш email адрес не подтвержден': {
			message: 'Пользователь не подтверждён. Подтвердите email в разделе ',
			link: '/account/profile',
			linkMessage: 'Профиль'
		},

		'Пользователь не найден': {
			message: 'Для просмотра необходимо ',
			link: '/login',
			linkMessage: 'авторизоваться '
		},
		Сотрудник: {
			message: 'Для совместной работы с сотрудниками нужно быть владельцем'
		},
		'Тариф для сотрудников': {
			message:
				'Для совместной работы с сотрудниками смените тариф на подходящий в разделе',
			link: '/account/tariffs',
			linkMessage: 'Тарифы и оплата',
			listInfo: listData
				? 'Высылать доступ сотрудникам можно на тарифах:'
				: null,
			listData: listData
		},
		'Вы не заполнили все необходимые данные в профиле': {
			message: 'Пожалуйста, заполните личные данные в разделе ',
			link: '/account/profile',
			linkMessage: 'Профиль'
		},
		'Нужна компания': {
			message: 'Необходимо заполнить данные вашей компании в разделе',
			link: '/account/profile',
			linkMessage: 'Профиль'
		},
		'Владелец у источников': {
			message: 'Для работы с источниками нужно быть владельцем компании'
		},
		'Тариф источников': {
			message: 'Для работы с источниками смените тариф на подходящий в разделе',
			link: '/account/tariffs',
			linkMessage: 'Тарифы и оплата',
			listInfo: listData ? 'Работать с источниками можно на:' : null,
			listData: listData
		},
		'Соединение уже установлено': {
			message: 'Соединение уже установлено'
		},
		dev: {
			message: 'Раздел находится в разработке'
		},
		any: {
			message: 'Возникла ошибка'
		}
	};
	console.log(errorKey);

	//@ts-ignore
	const errorInfo = errorNavigation[errorKey] || errorNavigation.any;

	const handleGoBack = () => {
		standardNavigate(-1);
	};

	return (
		<div>
			<div className={clsx('profile-overlay ', !isWindow && 'fixed')}>
				<div className='profile-overlay-wrapper'>
					<div className='profile-overlay-content'>
						<p>
							{errorInfo?.message || errorInfo.any}{' '}
							{errorInfo?.link && (
								<SmartLink to={errorInfo?.link}>
									"{errorInfo?.linkMessage}"
								</SmartLink>
							)}
						</p>
						<br />
						{errorInfo.listInfo && <p>{errorInfo.listInfo}</p>}
						{errorInfo.listData && (
							<p>
								{listData?.map((item, index) => (
									<div className='profile-overlay-item' key={index}>- {item}</div>
								))}
							</p>
						)}
					</div>
					{!isWindow && (
						<div className='profile-overlay-close'>
							<p>
								<button onClick={handleGoBack}>
									<svg
										height='20'
										width='20'
										viewBox='0 0 20 20'
										aria-hidden='true'
										focusable='false'
										className='css-tj5bde-Svg'
									>
										<path d='M14.348 14.849c-0.469 0.469-1.229 0.469-1.697 0l-2.651-3.030-2.651 3.029c-0.469 0.469-1.229 0.469-1.697 0-0.469-0.469-0.469-1.229 0-1.697l2.758-3.15-2.759-3.152c-0.469-0.469-0.469-1.228 0-1.697s1.228-0.469 1.697 0l2.652 3.031 2.651-3.031c0.469-0.469 1.228-0.469 1.697 0s0.469 1.229 0 1.697l-2.758 3.152 2.758 3.15c0.469 0.469 0.469 1.229 0 1.698z'></path>
									</svg>
								</button>
							</p>
						</div>
					)}
				</div>
			</div>
		</div>
	);
};
