import {
	keepPreviousData,
	useQuery,
	useQueryClient
} from '@tanstack/react-query';
import { useFeedStore } from '../../../app/store';
import { useEffect, useState } from 'react';
import { useAlertMessage } from '../../../shared/hooks';
import FeedService from '../../../shared/services/feed.service';

export const usePriceList = () => {
	const result = useQuery({
		queryFn: () => FeedService.getPriceList(),
		queryKey: ['all price list'],
		retry: 0,

		select: ({ data }) => data
	});

	return result;
};

export const useTaskStatus = (id: string) => {
	const { onDeleteTaskId } = useFeedStore();
	const [isFinal, setFinal] = useState(false);

	const result = useQuery({
		queryFn: () => FeedService.getStatus(id),
		enabled: !!id && !isFinal,
		queryKey: ['task status', id],
		retry: 0,
		placeholderData: keepPreviousData,
		refetchInterval: 10000,
		select: ({ data }) => data
	});

	useEffect(() => {
		setFinal(false);
	}, [id]);

	useEffect(() => {
		if (result.data && result.data?.status !== 'PENDING') {
			setFinal(true);

			setTimeout(() => {
				onDeleteTaskId(id);
			}, 1000);
		}
	}, [result.data]);

	const result2 = useTaskResult(isFinal ? id : undefined);

	return { result, result2 };
};
export const useTaskResult = (id?: string) => {
	const queryClient = useQueryClient();
	const { addAlertMessage } = useAlertMessage();

	const result = useQuery({
		queryFn: () => FeedService.getResultTask(id!),
		enabled: !!id,
		queryKey: ['task result', id],
		retry: 0,
		select: ({ data }) => {
			queryClient.invalidateQueries({ queryKey: [`all price list`] });

			// if (Object.keys(data.errors).length > 0) {
			// 	addAlertMessage('Прайс лист не прошел проверку', 'error');
			// } else {
			// 	addAlertMessage('Прайс лист успешно загружен', 'success');
			// }

			return data;
		}
	});

	return result;
};
