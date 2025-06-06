/**
 * Функция для скачивания файла по указанному URL.
 *
 * @param {string} url - URL файла, который нужно скачать.
 * @param {string} filename - Имя файла, под которым он будет сохранен.
 */
export const downloadFile = (url: string, filename: string): void => {
	const link = document.createElement('a');
	link.href = url; // Устанавливаем URL файла
	link.download = filename; // Устанавливаем имя файла
	document.body.appendChild(link); // Добавляем ссылку в DOM
	link.click(); // Имитируем клик по ссылке
	document.body.removeChild(link); // Удаляем ссылку из DOM
};
