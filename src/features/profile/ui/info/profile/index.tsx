import { FirstNumber, SecondNumber, ThirdNumber } from 'assets/Numbers';
import 'assets/input.scss';
import { useGetCompany } from 'features/company/api/useGetCompany';
import HelpModal from 'features/help/ui/help-modal';
import { useGetUser } from 'features/profile/api/useGetUser';
import { useState } from 'react';
import { useQueryParams } from 'shared/hooks';
import Dropdown from 'shared/ui/dropdown';
import ProfileInfoCompany from '../company';
import SocialSite from '../social-site';
import ProfileInfoUser from '../user';
import './ProfileInfo.scss';

const ProfileInfo = () => {
	const { ref } = useQueryParams();

	const { userData } = useGetUser();
	const isTelegram = ref === 'telegram';

	const { companyData } = useGetCompany(userData?.company_id);

	const [isModalVisible, setModalVisible] = useState(false);

	const openModal = () => {
		setModalVisible(true);
	};

	const closeModal = () => {
		setModalVisible(false);
	};

	return (
		<>
			<div className='profile-container'>
				<div className='warning-text'>
					<p>
						Пожалуйста, вводите достоверные данные, которые, при необходимости,
						сможете <br /> подтвердить документально
					</p>
					<p>
						<strong style={{ color: 'red' }}>*</strong> - обязательное поле для
						заполнения
					</p>
				</div>

				<Dropdown
					title='Личные данные'
					content={<ProfileInfoUser />}
					number={<FirstNumber />}
					defaultValue={!isTelegram}
					showArrow={true}
				/>
				
				<Dropdown
					title='Ваша компания'
					content={<ProfileInfoCompany companyInfo={companyData} />}
					number={<SecondNumber />}
					defaultValue={false}
					showArrow={true}
					warning={true}
				/>

				<Dropdown
					title={'Другое'}
					content={<SocialSite userData={userData} />}
					number={<ThirdNumber />}
					defaultValue={false}
					showArrow={true}
					warningText={
						<div>
							<p>
								Привязка вашего Telegram-аккаунта необходима для безопасной
								идентификации в экосистеме KИRA и доступа к расширенному
								функционалу сервисов:
							</p>
							<ul>
								<li>KIRA.Бот - быстрый доступ к порталу через телеграм</li>
								<li>KIRA.VPN - анонимное защищенное подключение к интернету</li>
							</ul>
						</div>
					}
				/>

				<div className='info-help' onClick={openModal}>
					<p>Нужна помощь в регистрации?</p>
				</div>
			</div>
			<HelpModal isOpen={isModalVisible} onClose={closeModal} />
		</>
	);
};

export default ProfileInfo;
