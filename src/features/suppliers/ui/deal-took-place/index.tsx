import 'app/styles/modal.scss';
import { usePartnersActions } from '../../../partners/api/usePartnersActions';
import ReviewsModal from '../../../reviews/ui/reviews-modal';
import { FC, useState } from 'react';
import { useAlertMessage } from '../../../../shared/hooks';
import { TSupplier } from '../../../../shared/services/types';
import { Button } from '../../../../shared/ui/form/button';
import { Modal } from '../../../../shared/ui/modal';

interface IProps {
	isOpen: boolean;
	onClose: () => void;
	data: TSupplier.RequestDataMini;
}

const DealTookPlace: FC<IProps> = ({ isOpen, onClose, data }) => {
	const id = data?.id;
	const isHasReview = data?.id_my_review

	const [isModalVisible, setModalVisible] = useState(false);
	const { updateInfoRequest } = usePartnersActions();

	const { addAlertMessage } = useAlertMessage();

	const handlerToArchive = async () => {
		try {
			await updateInfoRequest.mutateAsync({ archived: false, id: data.id });
			addAlertMessage('Запрос успешно разархивирован', 'success');
			onClose();
		} catch (error: any) {
			addAlertMessage(error, 'error');
		}
	};

	const onCompletedChange = async (completed: boolean) => {
		try {
			await updateInfoRequest.mutateAsync({
				status: completed ? 'COMPLETED' : 'ABORTED',
				archived: true,
				id: id
			});

			// if (checkReview) return onClose();

			openModal();
		} catch (error: any) {
			addAlertMessage(error, 'error');
		}
	};

	const changeTrade = async (completed: boolean) => {
		if (data.archived) {
			handlerToArchive();
		} else {
			onCompletedChange(completed);
		}
	};

	const openModal = () => {
		setModalVisible(true);
		onClose();
	};

	const closeModal = () => {
		setModalVisible(false);
	};

	return (
		<>
			<Modal
				isOpen={isOpen}
				onClose={onClose}
				maxWidth={580}
				title={data?.archived ? 'Разархивировать?' : 'Состоялась ли сделка?'}
				wrapperClassName='modal-remove'
			>
				<div className='modal__btns'>
					<Button
						disabled={updateInfoRequest.isPending}
						mode='outline'
						onClick={() => (data?.archived ? onClose() : changeTrade(false))}
					>
						Нет
					</Button>
					<Button
						disabled={updateInfoRequest.isPending}
						mode='outline'
						onClick={() => changeTrade(true)}
					>
						Да
					</Button>
				</div>
			</Modal>
			<ReviewsModal
				userId={isHasReview}
				requestId={id}
				isOpen={isModalVisible}
				onClose={closeModal}
				supplierId={data?.supplier?.id}
			/>
		</>
	);
};

export default DealTookPlace;
