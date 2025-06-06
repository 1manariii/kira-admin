import { subDomainRouts } from '../../app/providers/route/subDomainRouts';

export const getSubDomain = () => {
	//TODO переименовать или вообще стереть
	const subdomain = getSubdomainOther(window.location.hostname);

	const main = subDomainRouts.find(app => app.main);
	if (!main) throw new Error('Must have main app');

	if (!subdomain) return main.app;

	const app = subDomainRouts.find(app => subdomain === app.subdomain);
	return app?.app || main.app;
};

const getSubdomainOther = (location: string) => {
	const locationParts = location.split('.');

	let sliceTill = -2;

	const isLocalHost = locationParts.slice(-1)[0] === 'localhost';
	if (isLocalHost) sliceTill = -1;

	const subdomainParts = locationParts.slice(0, sliceTill);
	return subdomainParts.join('.');
};
