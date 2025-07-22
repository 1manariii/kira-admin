import { FC } from 'react';
import { Rating } from '../../../shared/ui/rating';
import { declineWords } from '../../../shared/utils';
import { RatingLine } from './rating-line';

interface IProps {
    reviewData: {
        review: string | number;
        reviews_count: number;
        rating: Record<number, number>;
    };
}

export const ReviewStats: FC<IProps> = ({ reviewData }) => {
    const ratingData = [5, 4, 3, 2, 1];
    const totalCount = reviewData.reviews_count ?? 0;
    const allCountReviews = declineWords(totalCount, [
        'отзыв',
        'отзыва',
        'отзывов'
    ]);

    return (
        <div className='raging-statistics'>
            <div className='raging-statistics__block-for-mob'>
                <div className='raging-statistics__header'>
                    <Rating
                        count={Number(reviewData?.review) || 0}
                        allCount={5}
                        nextText={allCountReviews}
                    />
                </div>

                <div className='raging-statistics__note'>
                    <p>
                        Отзывы могут оставлять только те, у кого состоялась сделка. Так мы
                        формируем честный рейтинг.
                    </p>
                </div>
            </div>

            <div className='raging-statistics__count-reviews'>{allCountReviews}</div>

            <div className='raging-statistics-stars'>
                {ratingData.map(ratingValue => (
                    <RatingLine
                        key={ratingValue}
                        count={reviewData?.rating?.[ratingValue] ?? 0}
                        rating={ratingValue}
                        allCount={totalCount || 1}
                    />
                ))}
            </div>
        </div>
    );
};