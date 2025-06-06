import 'app/styles/modal.scss';
import { usePartnersActions } from '../../../features/partners/api/usePartnersActions';
import { FC } from 'react';
import { useAlertMessage } from '../../../shared/hooks';
import { TSupplier } from '../../../shared/services/types';
import { Button } from '../../../shared/ui/form/button';
import { Modal } from '../../../shared/ui/modal';

interface IProps {
	isOpen: boolean;
	onClose: () => void;
	data: TSupplier.RequestDataMini;
}
const DeleteRequest: FC<IProps> = ({ isOpen, onClose, data }) => {
	const { updateInfoRequest, deleteInfoRequest } = usePartnersActions(data?.id);
	const { addAlertMessage } = useAlertMessage();

	const handlerToArchive = async () => {
		try {
			await updateInfoRequest.mutateAsync({ archived: true, id: data.id });
			addAlertMessage('Запрос успешно закрыт', 'success');
			onClose();
		} catch (error: any) {
			addAlertMessage(error, 'error');
		}
	};

	const removeToRequest = async () => {
		try {
			await deleteInfoRequest.mutateAsync(data.id);
			addAlertMessage('Запрос успешно удален', 'success');
			onClose();
		} catch (error: any) {
			addAlertMessage(error, 'error');
		}
	};

	const closeRequest = async () => {
		if (data?.archived) {
			removeToRequest();
		} else {
			handlerToArchive();
		}
	};

	return (
		<Modal
			isOpen={isOpen}
			onClose={onClose}
			maxWidth={580}
			title={
				data?.archived
					? 'Уверены, что хотите удалить запрос?'
					: 'Уверены, что хотите добавить в архив?'
			}
			wrapperClassName='modal-remove'
		>
			<div className='modal__btns'>
				<Button mode='outline' onClick={closeRequest}>
					Да
				</Button>
				<Button mode='outline' onClick={onClose}>
					Нет
				</Button>
			</div>
		</Modal>
	);
};

export default DeleteRequest;
