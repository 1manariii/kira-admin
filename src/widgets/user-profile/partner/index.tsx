import { FirstNumber, SecondNumber, ThirdNumber } from '../../../assets/Numbers';
import VerificationStatus from '../../../entities/partners/verification-status';
import { useGetCompany } from '../../../features/company/api';
import { usePartnersActions } from '../../../features/partners/api/usePartnersActions';
import { useGetUser } from '../../../features/profile/api/useGetUser';
import ProfileInfoAdditional from '../../../features/profile/ui/info/additional';
import { useMyPartnerDetail } from '../../../features/suppliers/api';
import { useGetTariff } from '../../../features/tariff/api/useGetTariff';
import moment from 'moment-timezone';
import { useRef, useState } from 'react';
import { FieldValues, useForm } from 'react-hook-form';
import { useAlertMessage } from '../../../shared/hooks';
import { TAgent, TCommon } from '../../../shared/services/types';
import Dropdown from '../../../shared/ui/dropdown';
import { FormWrapper } from '../../../shared/ui/form/form-wrapper';
import { tokenParse } from '../../../shared/utils';
import { ensureHttps } from '../supplier';
import './ProfilePartners.scss';
import ProfilePartnersSurvey from './survey';
import ProfilePartnersTerms from './terms';

const partnerListAccess = [
	`Поставщик`,
	`Корпоративный поставщик`,
	`Прайс-лист с меткой "Под заказ"`,
	`Размещение прайс-листа`,
	'Стать агентом на год'
];

const BecomePartners = () => {
	const methods = useForm({
		defaultValues: {
			workDays: [],
			delivery_services: []
		}
	});

	const { data: partnerInfo, ...partnerInfoRest } = useMyPartnerDetail();
	const refForm = useRef<HTMLFormElement>();
	const { addLogo, onCreatePartner } = usePartnersActions();
	const { userData } = useGetUser();
	const { tariffName, isPending } = useGetTariff();
	const { is_boss } = tokenParse();
	const { companyData } = useGetCompany(userData?.company_id);

	const { addAlertMessage } = useAlertMessage();
	const [showOverlay, setShowOverlay] = useState<string | boolean>(false);

	const [isOpen, setIsOpen] = useState(false);

	const onCloseModal = () => {
		setIsOpen(false);
	};

	const handlePartnerData = async (data: FieldValues) => {
		const value = data;
		const distributors = value?.distributors?.map((item: any) => item.value);

		const vendors = value?.vendors?.map((item: any) => ({
			vendor: item.vendor,
			status: item.status
		}));

		const manufacturers = value?.manufacturers?.map((item: any) => ({
			manufacturer_id: item.manufacturer.value,
			status: item.status
		}));

		const logo = value.logo;

		const workdays = value?.workDays?.reduce(
			(acc: number[], item: boolean, index: number) => {
				if (item) return [...acc, index];
				return acc;
			},
			[]
		);

		const countriesIds = value?.country_ids?.map(
			(v: TCommon.TOption) => v.value
		);

		const dataObject: TAgent.Create = {
			supplier: {
				name: value?.name,
				description: value?.description,
				phone_number: value?.phone_number,
				site_url: ensureHttps(data?.site_url),
				currency_id: userData?.currency?.id || 'RUB˝',
				country_id: value?.country?.value || userData?.country.id,
				countries_ids: countriesIds,
				email: value?.email,
				city_id: value?.city?.value,
				manufacturers: manufacturers
			},
			nds: [value?.nds?.value],
			time_zone: moment.tz.guess(),
			product_delivery: value?.product_delivery,
			product_documents: value.product_documents.value,
			answer_time: value?.answer_time,

			vendors: vendors,
			suppliers_ids: distributors,
			surcharge: value?.surcharge,
			work_days: workdays,
			service_center: value?.service_centers
		};

		try {
			await onCreatePartner.mutateAsync(dataObject as TAgent.Create);
			addAlertMessage('Заявка на регистрацию агента отправлена', 'info');
			if (logo) {
				await addLogo.mutateAsync(logo);
			}
		} catch (error: any) {
			addAlertMessage(error, 'error');
		}

		if (refForm.current) {
			refForm.current.click();
		}
	};

	const checkSub = () => {
		return partnerListAccess.includes(tariffName);
	};

	const isCoorpTariff = checkSub();

	return (
		<>
			{partnerInfo?.status && (
				<VerificationStatus status={partnerInfo?.status} />
			)}

			<div className='profile-container partners-container'>
				<div className='warning-text'>
					<p>
						Пожалуйста, вводите достоверные данные, которые, при необходимости,
						сможете подтвердить документально
					</p>
					<p>
						<strong style={{ color: 'red' }}>*</strong> - обязательное поле для
						заполнения
					</p>
				</div>
				<FormWrapper
					methods={methods}
					onSubmit={handlePartnerData}
					className='terms-form'
					noValidateForm
				>
					<Dropdown
						title='Анкета'
						content={
							<ProfilePartnersSurvey
								methods={methods}
								defaultData={partnerInfo}
							/>
						}
						number={<FirstNumber />}
					/>
					<Dropdown
						title='Ваши компетенции'
						content={
							<>
								<ProfilePartnersTerms
									methods={methods}
									defaultData={partnerInfo}
								/>
							</>
						}
						number={<SecondNumber />}
					/>

					<Dropdown
						title='Дополнительные вопросы'
						content={
							<ProfileInfoAdditional
								ref={refForm}
								additionalInfo={companyData}
								partnerInfo={partnerInfo}
							/>
						}
						number={<ThirdNumber />}
					/>

					{/* <Dropdown
						title='Документы'
						content={
							<ProfilePartnersDocuments
								onDataChange={handleCapacitiesData}
								methods={methods}
								defaultData={partnerData}
							/>
						}
						number={<FourNumber />}
					/> */}

					{!partnerInfo && (
						<button type='submit' className='btn partnerrequest-button'>
							Отправить на проверку
						</button>
					)}
				</FormWrapper>

				{!!showOverlay && (
					<div className='profile-overlay'>
						<div className='profile-overlay-content'>
							<p>{typeof showOverlay === 'string' && showOverlay}</p>
						</div>
					</div>
				)}

				{/* <PartnerPermissionModal
					isOpen={isOpen}
					onClose={onCloseModal}
					title='Агентом можно стать на следующих тарифах:'
					data={partnerListAccess}
				/> */}
			</div>
		</>
	);
};

export default BecomePartners;
