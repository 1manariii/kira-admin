import { useMutation } from '@tanstack/react-query';
import { queryClient } from '../../../shared/libs/react-query';
import DistributorService from '../../../shared/services/distributor.service';
import { TDistributor } from '../../../shared/services/types/disctibutor.types';

export const useDistributorActions = () => {
	const onCreateDistributor = useMutation({
		mutationFn: (data: TDistributor.Create) =>
			DistributorService.createDistributor(data),
		mutationKey: ['create distributor'],
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: [`partner info`] });
		}
	});
	const onUpdateDistributor = useMutation({
		mutationFn: (data: TDistributor.Update) =>
			DistributorService.updateDistributor(data),
		mutationKey: ['update distributor'],
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: [`partner info`] });
		}
	});
	return { onCreateDistributor, onUpdateDistributor };
};
