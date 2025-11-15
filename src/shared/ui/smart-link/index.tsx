import { ReactNode } from 'react';
import { NavLink, To } from 'react-router';
import { getFullUrlForRoute } from '../../hooks/findRouteSubdomain';
import { useDomainTransition } from '../transition-loader';
import Cookies from 'js-cookie';

interface SmartLinkProps {
	to: string | number;
	children: ReactNode;
	className?: string;
	onClick?: (e: React.MouseEvent) => void;

	[key: string]: any;
}

/**
 * Компонент SmartLink автоматически определяет, в каком поддомене
 * должен находиться маршрут, и перенаправляет соответственно
 */
export const SmartLink = ({
	to,
	children,
	className,
	onClick,
	...rest
}: SmartLinkProps) => {
	const { startTransition } = useDomainTransition();

	if (typeof to === 'number') {
		return (
			<NavLink
				to={to as unknown as To}
				className={className}
				onClick={onClick}
				{...rest}
			>
				{children}
			</NavLink>
		);
	}

	if (typeof to === 'string' && (to.includes('login') || to.includes('register'))) {
		const isAuthApp = Cookies.get('kira_login');
		const token = Cookies.get('kira_access_token');

		if (token) {
			// Если уже авторизован — не показываем ссылку на вход
			// (опционально: можно скрыть или заменить на "личный кабинет")
			return null;
		}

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
		const targetPort = port;

		// 🔑 Парсим путь и параметры из `to`
		const [path, query] = to.split('?');
		const isLogin = path.includes('login');
		const targetPath = isLogin ? '/login' : '/register';

		// ✅ Формируем URL с сохранением query-параметров
		let targetUrl = `${protocol}//${targetHost}${targetPort}${targetPath}`;
		if (query) {
			targetUrl += `?${query}`;
		}

		return (
			<a href={targetUrl} className={className} {...rest}>
				{children}
			</a>
		);
	}

	const isExternalLink = to.startsWith('http') || to.startsWith('//');

	if (
		isExternalLink ||
		to.startsWith('#') ||
		to.startsWith('mailto:') ||
		to.startsWith('tel:')
	) {
		return (
			<NavLink to={to} className={className} onClick={onClick} {...rest}>
				{children}
			</NavLink>
		);
	}

	const handleClick = (e: React.MouseEvent) => {
		const fullUrl = getFullUrlForRoute(to);

		const currentUrlWithPath = window.location.href;
		const currentUrlObj = new URL(currentUrlWithPath);
		const targetUrlObj = new URL(fullUrl);

		if (currentUrlObj.host !== targetUrlObj.host) {
			e.preventDefault();

			if (e.ctrlKey || e.metaKey || e.shiftKey) {
				window.open(fullUrl, '_blank');
			} else {
				startTransition(fullUrl);
			}

			if (onClick) onClick(e);
		} else if (onClick) {
			onClick(e);
		}
	};

	return (
		<NavLink to={to} className={className} onClick={handleClick} {...rest}>
			{children}
		</NavLink>
	);
};
