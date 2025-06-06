import { TFeed } from '../../../shared/services/types/feed.service';

export const downloadErrorsAsFile = (
	errors: TFeed.Error,
	fileName?: string
) => {
	const errorText = Object.entries(errors)
		.map(([key, value]) => {
			// Проверяем, является ли значение строкой или массивом
			const messages = Array.isArray(value) ? value.join('\n') : value;
			return `${key}:\n${messages}`;
		})
		.join('\n\n');

	// Создаем Blob из текста
	const blob = new Blob([errorText], { type: 'text/plain' });
	const url = URL.createObjectURL(blob);

	// Создаем временную ссылку для скачивания
	const a = document.createElement('a');
	a.href = url;
	a.download = fileName || 'errors.txt'; // Имя файла
	document.body.appendChild(a);
	a.click();

	// Удаляем ссылку и освобождаем память
	document.body.removeChild(a);
	URL.revokeObjectURL(url);
};
