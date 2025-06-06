import { ReviewStats } from '../../../../entities/partners/reviews-stats';
import { ReviewBlock } from '../../../partners/ui/review-block';
import { ReviewsSort } from '../../../partners/ui/reviews-sort';
import { useGetReviews } from '../../api/useReviewsList';
import { calculateAverageRating } from '../../helper';
import { FC, memo, useEffect, useState } from 'react';
import { TReview, TSupplier, TUser } from '../../../../shared/services/types';
import { Button } from '../../../../shared/ui/form/button';

import { DownloadMore } from '../../../../shared/ui/form/download-more';
import ReviewsModal from '../reviews-modal';

interface IProps {
	data?: TSupplier.DataDetail;
	supplier_type?: TSupplier.SupplerType;
	setReview: React.Dispatch<React.SetStateAction<any>>;
	userData?: TUser.Data;
}

const defaultPage = {
	page: 1,
	page_size: 20
};

const defaultRating = {
	5: 0,
	4: 0,
	3: 0,
	2: 0,
	1: 0
};
export const ReviewList: FC<IProps> = memo(({ data, setReview, userData }) => {
	// const { data: dataRequest } = useGetRequestById(data?.id);
	const [isOpen, setIsOpen] = useState(false);
	const [reviews, setReviews] = useState<TSupplier.Review[]>([]);
	const [filter, setFilter] = useState<TReview.Filter>();
	const [rating, setRating] = useState(defaultRating);
	const [sort, setSort] = useState('created_at');

	const { reviewsList } = useGetReviews(filter);

	useEffect(() => {
		if (data)
			setFilter({
				...defaultPage,
				supplier_id: data.id,
				order_by: sort
			});
	}, [data, sort]);

	useEffect(() => {
		if (reviewsList.reviewsCount) {
			setRating(prev => ({ ...prev, ...reviewsList.reviewsCount }));
		}
	}, [!!reviewsList.reviewsCount]);

	useEffect(() => {
		if (reviewsList.data?.results) {
			setReviews(reviewsList.data.results);
		}

		setReview(reviewsList.data);
	}, [reviewsList.data]);

	const onSorting = (nameSort: string) => {
		setSort(nameSort);
	};

	const userReview = reviewsList.data?.user_review;

	const isShowMore =
		(reviewsList.data?.count || 0) > (reviewsList.data?.results?.length || 0);

	return (
		<>
			<div className='partner-reviews'>
				<div className='container'>
					<h2>Отзывы</h2>
					<div style={{ marginBottom: '30px' }}>
						<ReviewsSort onSorting={onSorting} />
					</div>
					<div className='partner-reviews__row'>
						<>
							{!reviews.length || !data ? (
								<h3 style={{ flex: 1 }}>Отзывы отсутствуют</h3>
							) : (
								<div className='partner-reviews__block'>
									<div className='partner-review-block'>
										{reviews?.map(item => (
											<ReviewBlock
												key={item.id}
												data={item}
												supplierId={data?.id}
												userData={userData}
											/>
										))}
									</div>
									{isShowMore && (
										<DownloadMore onClick={reviewsList.fetchNextPage} />
									)}
								</div>
							)}

							<div className='reviews-wrapper'>
								<ReviewStats
									reviewData={{
										review: calculateAverageRating(rating),
										reviews_count: reviewsList?.data?.count || 0,
										rating: rating
									}}
								/>
								{userData && (
									<Button
										onClick={() => setIsOpen(true)}
										className='button-review'
									>
										{userReview ? 'Обновить отзыв' : '	Оставить отзыв'}
									</Button>
								)}
							</div>
						</>
					</div>
				</div>
			</div>
			<ReviewsModal
				userReview={userReview}
				isOpen={isOpen}
				onClose={() => setIsOpen(false)}
				supplierId={data?.id}
			/>
		</>
	);
});
