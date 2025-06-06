import { subDomainRouts } from '../../app/providers/route/subDomainRouts';

const hasMatchingRoute = (router: any, path: string): boolean => {
	const routes = router.routes || [];
	return routes.some((route: any) => {
		if (route.path === path) return true;
		if (path.startsWith(route.path + '/')) return true;
		if (route.children) {
			return route.children.some((child: any) => {
				const fullChildPath =
					route.path + (route.path.endsWith('/') ? '' : '/') + child.path;
				return path === fullChildPath || path.startsWith(fullChildPath + '/');
			});
		}
		return false;
	});
};

export const findRouteSubdomain = (
	path: string
): { subdomain: string; exists: boolean } => {
	return {
		subdomain: '',
		exists: false
	};

	//TODO было использовано для поддоменов, не уверен насколько адекватно работает
	// const normalizedPath = path.startsWith('/') ? path.substring(1) : path;

	// for (const { subdomain, app } of subDomainRouts) {
	// 	if (hasMatchingRoute(app, `/${normalizedPath}`)) {
	// 		return { subdomain, exists: true };
	// 	}
	// }

	// const mainApp = subDomainRouts.find(app => app.main);

	// return {
	// 	subdomain: mainApp?.subdomain || '',
	// 	exists: false
	// };
};

export const getFullUrlForRoute = (path: string): string => {
	const { subdomain } = findRouteSubdomain(path);

	const currentHost = window.location.hostname;
	const protocol = window.location.protocol;
	const port = window.location.port ? `:${window.location.port}` : '';

	const baseDomain = getBaseDomain(currentHost);

	const host = subdomain ? `${subdomain}.${baseDomain}` : baseDomain;
	const fullUrl = `${protocol}//${host}${port}${
		path.startsWith('/') ? path : `/${path}`
	}`;

	return fullUrl;
};

const getBaseDomain = (hostname: string): string => {
	if (hostname === 'localhost') return hostname;

	const parts = hostname.split('.');

	const isLocalhost = parts[parts.length - 1] === 'localhost';
	const domainParts = isLocalhost ? parts.slice(-1) : parts.slice(-2);

	const baseDomain = domainParts.join('.');

	return baseDomain;
};
