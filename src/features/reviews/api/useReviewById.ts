import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ReviewService } from '../../../shared/services';
import SupplierService from '../../../shared/services/supplier.service';
import { TSupplier } from '../../../shared/services/types/supplier.types';

export const useReviewById = (id: number) => {
	const queryClient = useQueryClient();

	const deleteReview = useMutation({
		mutationFn: () => ReviewService.deleteReview(id),
		mutationKey: ['delete review', id],
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: [`get reviews list`] });
		}
	});

	const addAnswerReview = useMutation({
		mutationFn: (data: TSupplier.ReviewsData) =>
			SupplierService.addReviewAnswer(id, data),
		mutationKey: ['answer review', id],
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: [`get reviews list`] });
		}
	});

	return { deleteReview, addAnswerReview };
};
