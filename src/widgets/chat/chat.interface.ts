import { TChat } from '../../shared/services/types';

export interface IChatHistory extends Omit<TChat.DialogMessage, 'file'> {
	file: File | string | null;
	isCreate?: boolean;
}

export interface IGroupedMessages {
	date: string;
	items: IChatHistory[];
}
