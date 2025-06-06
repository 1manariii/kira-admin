import { IPaginate, IPaginateResponse } from './common.types';

export namespace TChat {
	export type UserDialogs = {
		id: number;
		email: string;
		last_name: string;
		first_name: string;
		last_message: DialogMessage;
	};

	export type DialogRequest = IPaginate & {
		receiver_id?: number;
	};

	export type DialogMessage = {
		id: number;
		content: string;
		file: string | null;
		from_user_id: number;
		to_user_id: number | null;
		is_read: boolean;
		created_at: string;
	};

	export type DialogResponse = IPaginateResponse & {
		results: DialogMessage[];
	};

	export type AttachFileMessage = {
		file: File;
		message_id: number;
	};
}
