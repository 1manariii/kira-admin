import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ReviewService } from '../../../shared/services';
import { TReview } from '../../../shared/services/types';

export const useReviewsActions = () => {
	const queryClient = useQueryClient();

	const onCreateComplaint = useMutation({
		mutationFn: (data: TReview.CreateComplaint) =>
			ReviewService.createComplaint(data),
		mutationKey: ['create complaint'],
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: [`get reviews list`] });
		}
	});

	const onAddReview = useMutation({
		mutationFn: (data: TReview.Create) => {
			return ReviewService.createReview(data);
		},
		mutationKey: ['add review'],
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: [`get reviews list`] });
			queryClient.invalidateQueries({ queryKey: [`get supplier`] });
		}
	});

	const onUpdateReview = useMutation({
		mutationFn: (data: TReview.Update) => {
			return ReviewService.updateReview(data);
		},
		mutationKey: ['add review'],
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: [`get reviews list`] });
			queryClient.invalidateQueries({ queryKey: [`get supplier`] });
		}
	});

	const onAddReviewResponse = useMutation({
		mutationFn: (data: TReview.AddReview) => {
			return ReviewService.addReviewResponse(data);
		},
		mutationKey: ['add review'],
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: [`get reviews list`] });
			queryClient.invalidateQueries({ queryKey: [`get supplier`] });
		}
	});

	const changeReviewScore = useMutation({
		mutationFn: (data: TReview.ReactionUpdate) =>
			ReviewService.putAReaction(data),
		mutationKey: ['change score review'],
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: [`get reviews list`] });
		}
	});

	return {
		onCreateComplaint,
		onAddReview,
		changeReviewScore,
		onAddReviewResponse,
		onUpdateReview
	};
};
