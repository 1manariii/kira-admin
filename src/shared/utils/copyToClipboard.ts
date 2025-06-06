/**
 * Копирует переданный текст в буфер обмена.
 *
 * @param {string} text - Текст, который нужно скопировать.
 * @returns {Promise<void>} - Промис, который разрешается, когда текст успешно скопирован.
 */
export const copyToClipboard = async (text: string): Promise<void> => {
	try {
		await navigator.clipboard.writeText(text); // Используем API буфера обмена
	} catch (err) {
		console.log('ошибка', err);
	}
};
