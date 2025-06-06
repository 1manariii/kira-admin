import { axiosInstance } from '../api';
import { getUserUrl } from '../api/config';
import { TUser } from './types/user.types';

const UserService = {
	async getUser(id: number) {
		const response = await axiosInstance.get<TUser.Data>(
			getUserUrl(`/profile/${id}`)
		);
		return response;
	},

	async updateUser(id: number, data: TUser.Update) {
		const response = await axiosInstance.patch<TUser.Data>(
			getUserUrl(`/profile/${id}`),
			data
		);
		return response;
	},

	async telegramConfirm(data: TUser.TelegramConfirm) {
		const { id, ...rest } = data;
		const response = await axiosInstance.patch<TUser.Data>(
			getUserUrl(`/profile/${id}/link/telegram/confirm`),
			rest
		);
		return response;
	},

	async deleteUser(id: number) {
		const response = await axiosInstance.delete<string>(
			getUserUrl(`/profile/${id}`)
		);
		return response;
	}
};

export default UserService;
