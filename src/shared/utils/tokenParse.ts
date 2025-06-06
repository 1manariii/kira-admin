import Cookies from 'js-cookie';

export const tokenParse = () => {
	const token = Cookies.get('kira_access_token');
	if (!token) return {};

	const base64Url = token.split('.')[1];
	if (!base64Url) return {};

	const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
	try {
		const jsonPayload = decodeURIComponent(
			window
				.atob(base64)
				.split('')
				.map(c => {
					return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
				})
				.join('')
		);
		const parsedJsonPayload = JSON.parse(jsonPayload);
		return parsedJsonPayload;
	} catch (error) {
		console.error("Error parsing token:", error);
		return {};
	}
};
