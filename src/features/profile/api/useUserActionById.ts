import { useMutation, useQueryClient } from '@tanstack/react-query';
import { UserService } from '../../../shared/services';
import CompanyService from '../../../shared/services/company.service';
import { TUser } from '../../../shared/services/types';

export const useUserActionById = () => {
	const queryClient = useQueryClient();

	const deleteCompanyUser = useMutation({
		mutationFn: (id: number) => CompanyService.deleteCompanyUser(id),
		mutationKey: ['deleteCompanyUser'],
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: [`get user`]
			});
			queryClient.invalidateQueries({
				queryKey: [`get users company`]
			});
		}
	});

	const telegramConfirm = useMutation({
		mutationFn: (data: TUser.TelegramConfirm) =>
			UserService.telegramConfirm( data),
		mutationKey: ['deleteCompanyUser'],
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: [`get user`]
			});
			queryClient.invalidateQueries({
				queryKey: [`get users company`]
			});
		}
	});

	return {
		deleteCompanyUser,
		telegramConfirm
	};
};
