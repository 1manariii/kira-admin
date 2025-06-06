export const formatNumberWithSpaces = (
	value: number | string | undefined
): string => {
	if (!value) return '0';
	return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
};
