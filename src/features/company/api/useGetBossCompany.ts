import { useQuery } from '@tanstack/react-query';
import { useGetUser } from '../../profile/api';
import CompanyService from '../../../shared/services/company.service';

export const useGetBossCompany = (id?: number) => {
	const { userData } = useGetUser();
	const companyId = id || userData?.company_id;

	const { isPending, isError, isSuccess, data, error } = useQuery({
		queryFn: () => CompanyService.getBossCompany(companyId),
		queryKey: ['get boss', companyId],
		enabled: !!companyId,
		select: ({ data }) => data
	});

	return { isPending, isError, isSuccess, error, bossData: data };
};
