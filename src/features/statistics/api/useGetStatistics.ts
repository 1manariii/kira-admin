import { useQuery } from '@tanstack/react-query';
import StatsService from '../../../shared/services/stats.service';
import { TStats } from '../../../shared/services/types';

export const useGetStatistics = (data?: TStats.Filter) => {
	const getViewProduct = useQuery({
		queryFn: () => StatsService.getViewProduct(data),
		queryKey: ['getViewProduct', data],
		retry: 0,
		select: ({ data }) => data
	});
	const getViewContact = useQuery({
		queryFn: () => StatsService.getView(data),
		queryKey: ['getView'],
		retry: 0,
		select: ({ data }) => data
	});
	const getCountProduct = useQuery({
		queryFn: () => StatsService.getCountProduct(data),
		queryKey: ['getCountProduct'],
		select: ({ data }) => data,
		retry: 0
	});

	return {
		getViewProduct,
		getCountProduct,
		getViewContact
	};
};
