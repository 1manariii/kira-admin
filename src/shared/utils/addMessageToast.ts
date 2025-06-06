import { Bounce, toast } from 'react-toastify';

export const addMessageToast = (
	text: any,
	type: 'success' | 'error' | 'info' = 'success'
) => {
	toast[type](text, {
		position: 'top-right',
		autoClose: 5000,
		hideProgressBar: false,
		closeOnClick: true,
		pauseOnHover: true,
		draggable: true,
		progress: undefined,
		theme: 'light',
		transition: Bounce
	});
};
