import 'features/profile/ui/add-distributor-modal/AddDistributorPopup.scss';
import 'features/profile/ui/popup-profile/Popup.scss';
import { FC } from 'react';
import { Link } from 'react-router';
import 'reactjs-popup/dist/index.css';
import { Modal } from '../../../shared/ui/modal';

interface IProps {
	url?: string;
	isOpen: boolean;
	onClose: () => void;
}
export const PartnersSendModal: FC<IProps> = ({ isOpen, onClose }) => {
	const handlePopupClose = () => {
		onClose();
	};

	return (
		<Modal
			isOpen={isOpen}
			onClose={handlePopupClose}
			title='Ваш запрос поставщику успешно отправлен.'
			maxWidth={600}
		>
			<div className='partner-page-modal-requisites'>
				<div className='requisites-popup-content'>
					<div className={'requisites-popup-list-item'}>
						Посмотреть активные заявки и срок ответа на запрос можно в{' '}
						<Link to={'/account/request-suppliers/'}>личном кабинете</Link>{' '}
					</div>

					<div className={'requisites-popup-list-item'}></div>
				</div>
			</div>
		</Modal>
	);
};
