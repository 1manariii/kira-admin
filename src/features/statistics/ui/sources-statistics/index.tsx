import 'assets/Numbers';
import 'assets/input.scss';

import { useGetTariff } from '../../../tariff/api/useGetTariff';
import { useState } from 'react';
import './SourcesStatistics.scss';
import 'features/auth/ui/AuthForm.scss'
import 'features/profile/ui/info/profile/ProfileInfo.scss'
import { useRoleUser } from '../../../../shared/hooks';
import DownloadMethod from './DownloadMethod';
import StatisticsDiagram from './StatisticsDiagram';

const partnerListAccess = [
	'Поставщик',
	'Корпоративный поставщик',
	`Прайс-лист с меткой "Под заказ"`,
	`Размещение прайс-листа`
];

const SourcesStatistics = () => {
	const { isOwnerCompany } = useRoleUser();
	const [showOverlay, setShowOverlay] = useState(false);
	const [isOpen, setIsOpen] = useState(false);
	const { tariffName, isPending } = useGetTariff();

	const onCloseModal = () => {
		setIsOpen(false);
	};

	const [isModalVisible, setModalVisible] = useState(false);

	const openModal = () => {
		setModalVisible(true);
	};

	const closeModal = () => {
		setModalVisible(false);
	};

	return (
		<>
			<div className='sources-statistics'>
				<div className='profile-container'>
					<div className='warning-text'>
						<p>Чтобы ваше предложение стало доступно, следуйте инструкции.</p>
					</div>
					{/* <Dropdown
						title='Источник данных'
						content={<DataSource />}
						number={<FirstNumber />}
					/> */}
					<DownloadMethod />
					{/* <Dropdown
						title='Способ загрузки'
						content={<DownloadMethod />}
						// number={<SecondNumber />}
						number={<FirstNumber />}

					/> */}
				</div>

				<StatisticsDiagram />
			</div>
			<div className='sources-statistics-support'>{/*<BannerSupport />*/}</div>

			{/* <BlurOverlay
				isWindow
				error={'dev'}
				// error={isOwnerCompany ? 'Тариф источников' : 'Владелец у источников'}
				listData={partnerListAccess}
			/> */}
		</>
	);
};

export default SourcesStatistics;
