export const backend_url2 = 'https://kira.pw/api';
export const frontend_url = 'http://79.174.86.61';
export const SOCKET_LOCAL = `ws://79.174.86.61:8000/api`;

export const WEB_SITE = import.meta.env.REACT_APP_WEB_SITE || 'https://kira.pw';
export const ADMIN_ID = Number(import.meta.env.REACT_APP_ADMIN_ID || 94);

export const backend_url =
	// import.meta.env.REACT_APP_API ||
	'https://api.kiratest.ru/main' 
	// || `http://79.174.86.61:8000/api`;

export const chat_socket_url =
	import.meta.env.REACT_APP_SOCKET ||
	'wss://api.kiratest.ru/main' ||
	'ws://79.174.86.61:8000/api';

export const getChatUrl = (string: string) => `/chat${string}`;
export const getCompanyUrl = (string: string) => `/company${string}`;
export const getHelpUrl = (string: string) => `/help${string}`;
export const getAgentUrl = (string: string) => `/agent${string}`;
export const getDistributorUrl = (string: string) =>
	`/supplier/distributor${string}`;
export const getPriceListUrl = (string: string) => `/prices${string}`;
export const getFeedUrl = (string: string) => `/feed${string}`;
export const getProductUrl = (string: string) => `/product${string}`;
export const getProjectUrl = (string: string) => `/project${string}`;
export const getStatsUrl = (string: string) => `/stats${string}`;
export const getSubscriptionUrl = (string: string) => `/subscription${string}`;
export const getSupplierUrl = (string: string) => `/supplier${string}`;
export const getReviewUrl = (string: string) => `/review${string}`;
export const getAuthUrl = (string: string) => `/user${string}`;
export const getUserUrl = (string: string) => `/user${string}`;
export const getUtilsUrl = (string: string) => `/utils${string}`;
export const getReportUrl = (string: string) => `/report${string}`;
export const getPaymentUrl = (string: string) => `/payment${string}`;
export const getReferralUrl = (string: string) => `/referral${string}`;
