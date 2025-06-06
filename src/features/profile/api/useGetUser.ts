import { useQuery } from '@tanstack/react-query';
import UserService from '../../../shared/services/user.service';
import { tokenParse } from '../../../shared/utils';

export const useGetUser = (id?: number) => {
	const userId = id || tokenParse().user_id;
	const { isPending, isError, isSuccess, data } = useQuery({
		queryFn: () => UserService.getUser(userId),
		queryKey: ['get user'],
		enabled: !!userId,
		select: ({ data }) => data
	});

	return { isPending, isError, isSuccess, userData: data };
};
