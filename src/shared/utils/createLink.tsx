import { getFullUrlForRoute } from '../hooks/findRouteSubdomain';

export const createLink = (
	url: string,
	forceDomain?: boolean,
	forceFullUrl?: boolean
): string => {
	// Если URL внешний, возвращаем как есть
	if (url.startsWith('http') || url.startsWith('//')) {
		return url;
	}

	// Устаревшее поведение - использовать основной домен (kira.pw)
	if (forceDomain) {
		const domain = 'https://kira.pw';
		return `${domain}${url}`;
	}

	// Если требуется полный URL или мы находимся в окружении браузера
	if (forceFullUrl || typeof window !== 'undefined') {
		// Используем новую функцию для определения правильного поддомена
		return getFullUrlForRoute(url);
	}

	// По умолчанию возвращаем относительный URL
	return url;
};
