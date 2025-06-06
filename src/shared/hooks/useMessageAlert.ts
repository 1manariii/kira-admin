import { AxiosError } from 'axios';
import { addMessageToast } from '../utils';

const strFile = (obj?: Record<string, any>) => {
	if (!obj || typeof obj === 'string') return null;

	const data = Object.values(obj).reduce((acc, item) => {
		if (Array.isArray(item)) {
			return item.reduce((accum, v) => {
				if (typeof v === 'string') return `${accum}${v}\n`;

				const res = Object.values(v);

				return `${accum}${res}\n`;
			}, '');
		}
		return `${acc}${item.join('\n')}\n`;
	}, '');

	return data;
};

function isAxiosError(error: any): error is AxiosError<any> {
	return error.isAxiosError === true;
}
const getMessageText = (
	message: string | string[] | AxiosError<any> | Error
): string => {
	if (Array.isArray(message)) {
		return message.join('\n');
	}

	if (typeof message === 'string') {
		return message;
	}

	if (isAxiosError(message)) {
		const detail = message.response?.data?.detail;
		if (typeof detail === 'string') {
			return detail;
		}

		const fileMessages = message.response?.data?.file?.join('\n');
		if (fileMessages) {
			return fileMessages;
		}

		return (
			strFile(message.response?.data) || message.message || 'Unknown error'
		);
	}

	return message.message || 'Unknown error';
};

const readBlobAsText = async (blob: Blob): Promise<string> => {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();

		// Обработчик события onload
		reader.onload = event => {
			resolve(event.target?.result as string);
		};

		// Обработчик события onerror
		reader.onerror = () => {
			reject(new Error('Ошибка при чтении Blob'));
		};

		// Читаем Blob как текст
		reader.readAsText(blob);
	});
};
export const getMessageError = async (
	message: string | string[] | AxiosError<any> | Error
) => {
	//@ts-ignore
	const isServiceError = message?.response?.data;
	if (isServiceError) {
		if (isServiceError instanceof Blob) {
			const message = await readBlobAsText(isServiceError);
			const responseObject = JSON.parse(message);
			const messageText =
				typeof responseObject?.detail === 'string'
					? responseObject?.detail
					: responseObject?.detail?.reason;

			return messageText;
		}

		const messageText =
			typeof isServiceError?.detail === 'string'
				? isServiceError?.detail
				: isServiceError?.detail?.reason;

		const finalMessage =
			messageText ||
			//@ts-ignore
			JSON.stringify(isServiceError?.detail?.map(v => v.loc + ' - ' + v.msg));

		return finalMessage;
	} else {
		const resultMessage = getMessageText(message);
		return resultMessage;
	}
};

export function useAlertMessage() {
	const addAlertMessage = async (
		message: string | string[] | AxiosError<any> | Error,
		type: 'success' | 'info' | 'error' = 'success'
	) => {
		const errorMessage = await getMessageError(message);

		addMessageToast(errorMessage, type);
	};

	return { addAlertMessage, getMessageError };
}
