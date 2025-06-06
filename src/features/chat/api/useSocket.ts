import Cookies from 'js-cookie';
import { useEffect, useState } from 'react';
import useWebSocket from 'react-use-websocket';
import { chat_socket_url } from '../../../shared/api/config';
import { TChat } from '../../../shared/services/types';

export const useWebSocketClient = (onError?: (error: string) => void) => {
	const accessToken = Cookies.get('kira_access_token');
	const [chatHistory, setChatHistory] = useState<TChat.DialogMessage[]>([]);

	const { sendJsonMessage, lastMessage } = useWebSocket(`${chat_socket_url}/ws/chat?token=${accessToken}`, {
		onOpen: () => {
			console.log('WebSocket Connected!');
		},
		onClose: (e: CloseEvent) => {
			const error =
				e.code === 1006
					? 'Соединение с чатом потеряно'
					: 'Ошибка соединения с чатом';
			onError?.(e.reason || error);
			console.log('WebSocket Disconnected!', e);
		},
		onMessage: e => {},
		shouldReconnect: (closeEvent: CloseEvent) => true,
		reconnectAttempts: 10,
		reconnectInterval: 3000
	});

	useEffect(() => {
		if (lastMessage?.data) {
			const wsData = JSON.parse(lastMessage.data);

			setChatHistory(prev => [...prev, wsData.message]);
		}
		// if (!chatHistory.length) {
			// sendFirstFile([]);
		// }
	}, [lastMessage]);

	return { chatHistory, sendJsonMessage, lastMessage };
};
