import { NavigateOptions, To, useNavigate } from 'react-router';
import { useDomainTransition } from '../ui/transition-loader';
import { getFullUrlForRoute } from './findRouteSubdomain';

/**
 * Хук для умной навигации с учетом поддоменов
 * Проверяет, должен ли маршрут открываться в другом поддомене, и осуществляет
 * соответствующее перенаправление с индикатором загрузки
 */
export const useSmartNavigate = () => {
	const navigate = useNavigate();
	const { startTransition } = useDomainTransition();

	return (to: string | number, options?: NavigateOptions) => {
		if (typeof to === 'number') {
			navigate(to as unknown as To, options);
			return;
		}

		if (to.startsWith('http') || to.startsWith('//')) {
			startTransition(to);
			return;
		}

		const fullUrl = getFullUrlForRoute(to);
		const currentUrlWithPath = window.location.href;
		const currentUrlObj = new URL(currentUrlWithPath);
		const targetUrlObj = new URL(fullUrl);

		if (currentUrlObj.host === targetUrlObj.host) {
			navigate(to, options);
		} else {
			startTransition(fullUrl);
		}
	};
};
