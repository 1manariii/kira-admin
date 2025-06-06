import { useLocation } from 'react-router';
import { useQueryParams } from '../../../../shared/hooks';
function splitName(name: string) {
	// Проверяем, есть ли пробел в строке
	if (name.includes(' ')) {
		return name.split(' '); // Разделяем по пробелу
	} else {
		// Разделяем по заглавным буквам
		return name.match(/[А-Я][а-я]*/g);
	}
}

export const useHelpRegister = () => {
	const location = useLocation();

	const params = useQueryParams();

	const urlParams = location.pathname.split('/');

	const initialsNew = decodeURIComponent(urlParams[2]).split(' ');

	const fio = splitName(decodeURIComponent(urlParams[3])) || [];
	const email = initialsNew[0] === "undefined" ? undefined : initialsNew[0];
	
	const first_nameNew = fio[0];
	const last_nameNew = fio[1];
	const patronymicNew = fio[2];
	const tokenNew = params?.token;

	return {
		email,
		last_nameNew: last_nameNew || first_nameNew,
		first_nameNew,
		patronymicNew,
		tokenNew
	};
};
