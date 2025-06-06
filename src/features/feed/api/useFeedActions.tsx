import { useMutation, useQueryClient } from '@tanstack/react-query';
import FeedService from '../../../shared/services/feed.service';
import { TFeed } from '../../../shared/services/types/feed.service';

export const useFeedActions = () => {
	const queryClient = useQueryClient();

	const onUpdatePriceList = useMutation({
		mutationFn: (data: TFeed.Create) => FeedService.addPriceList(data),
		mutationKey: ['addPriceList'],
		retry: 0,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: [`all price list`] });
		}
	});
	const onUpdatePriceListApi = useMutation({
		mutationFn: (data: TFeed.CreateApi) => FeedService.addApiPriceList(data),
		mutationKey: ['addApiPriceList'],
		retry: 0,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: [`all price list`] });
		}
	});

	return {
		onUpdatePriceList,
		onUpdatePriceListApi
	};
};
