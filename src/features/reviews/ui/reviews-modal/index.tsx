import 'app/styles/modal.scss';
import StarRating from '../../../../assets/StarRatingю';
import { useReviewsActions } from '../../api';
import { FC, useEffect, useState } from 'react';
import { FieldValues, useForm } from 'react-hook-form';
import { useAlertMessage } from '../../../../shared/hooks';
import { TReview } from '../../../../shared/services/types';
import { FormWrapper } from '../../../../shared/ui/form/form-wrapper';
import { Input } from '../../../../shared/ui/form/input';
import { Modal } from '../../../../shared/ui/modal';

interface IProps {
	isOpen: boolean;
	onClose: () => void;
	supplierId?: number;
	requestId?: number;
	userReview?: TReview.UserReview;
	userId?: number;
}

const ReviewsModal: FC<IProps> = ({
	isOpen,
	onClose,
	supplierId,
	requestId,
	userReview,
	userId
}) => {
	const form = useForm();
	const [mark, setMark] = useState<number | null>(null);
	const { addAlertMessage } = useAlertMessage();
	const { onAddReview, onUpdateReview } = useReviewsActions();

	useEffect(() => {
		if (!isOpen) {
			form.reset({});
		}
	}, [isOpen]);

	useEffect(() => {
		if (userReview) {
			setMark(userReview.mark);
			form.setValue('text', userReview.text);
		}
	}, [userReview]);

	const onSubmitReview = async (formValues: FieldValues) => {
		try {
			const res = {
				mark: mark!,
				text: formValues.text,
				supplier_id: supplierId!,
				request_id: requestId
			};
			const id = userReview?.id || userId;

			if (id) {
				await onUpdateReview.mutateAsync({ id: id, ...res });
			} else {
				await onAddReview.mutateAsync(res);
			}

			addAlertMessage(
				userReview ? 'Отзыв успешно обновлен' : 'Отзыв успешно оставлен',
				'success'
			);
			onClose();
		} catch (error: any) {
			addAlertMessage(error, 'error');
		}
	};

	return (
		<Modal
			// wrapperClassName='modal-complaint'
			title={'Хотите поделится впечатлением, оставив оценку и отзыв?'}
			isOpen={isOpen}
			onClose={onClose}
			maxWidth={545}
		>
			<div className='modal__form reviews-form'>
				<p>Оцените работу поставщика</p>
				<StarRating totalStars={5} onChange={setMark} mark={mark} />
				<FormWrapper methods={form} onSubmit={onSubmitReview}>
					<Input
						name='text'
						placeholder='Оставьте комментарий'
						label='Оставьте комментарий'
						control={form.control}
						textArea
					/>
					<button className='btn'>Отправить</button>
				</FormWrapper>
			</div>
		</Modal>
	);
};

export default ReviewsModal;
