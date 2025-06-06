import { FC } from 'react';
import { TChat } from '../../../../shared/services/types/chat.types';

interface IProps {
	chatHistory: TChat.DialogMessage[];
}
export const MessageCommand: FC<IProps> = ({ chatHistory }) => {
	const regex = /00:0[0-4]/;

	const getDate = (data: string) => {
		const date = data.split('T');
		const date2 = date[1].split('.');
		const date3 = date2[0];
		const date4 = date3.split(':');
		const date5 = date4[0] + ':' + date4[1];
		return date5;
	};

	const botTime = (timeToSubtract: string) => {
		if (!timeToSubtract) return '';

		const now = new Date();
		const hours = now.getHours();
		const minutes = now.getMinutes();
		const [hoursToSubtract, minutesToSubtract] = timeToSubtract.split(':');
		let resultHours = hours - Number(hoursToSubtract);
		let resultMinutes = minutes - Number(minutesToSubtract);

		if (resultMinutes < 0) {
			resultMinutes += 60;
			resultHours -= 1;
		}

		if (resultHours < 0) {
			resultHours += 24;
		}

		const formattedHours = String(resultHours).padStart(2, '0');
		const formattedMinutes = String(resultMinutes).padStart(2, '0');

		return `${formattedHours}:${formattedMinutes}`;
	};

	if (
		!regex.test(botTime(getDate(chatHistory[0].created_at))) &&
		chatHistory[0].from_user_id !== 1
	) {
		return null;
	}

	return (
		<div className='message admin'>
			<h1>Бот KИRA</h1>
			<p>
				Просим прощения за задержку, поддержка свяжется с вами в ближайшее время
			</p>
			<ul className='bot-commands'>
				<li>Помощь в заполнении документов</li>
				<li>Возврат</li>
				<li>Оплата</li>
				<li>Общение с дистрибьютором</li>
				<li>Оставить жалобу</li>
				<li>Другой вопрос</li>
			</ul>
		</div>
	);
};
