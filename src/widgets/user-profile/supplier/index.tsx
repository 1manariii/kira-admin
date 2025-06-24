import { FirstNumber, SecondNumber, ThirdNumber } from 'assets/Numbers';
import { PartnerPermissionModal } from 'entities/partners/permission-modal';
import VerificationStatus from 'entities/partners/verification-status';
import { useCompanyTypes } from 'features/company/api';
import { usePartnersActions } from 'features/partners/api/usePartnersActions';
import { useGetUser } from 'features/profile/api/useGetUser';
import {
	useMySupplierDetail,
	useSuppliersActions
} from 'features/suppliers/api';
import { useGetTariff } from 'features/tariff/api/useGetTariff';
import { useState } from 'react';
import { FieldValues, useForm } from 'react-hook-form';
import { useAlertMessage } from 'shared/hooks';
import { TSupplier } from 'shared/services/types';
import Dropdown from 'shared/ui/dropdown';
import { FormWrapper } from 'shared/ui/form/form-wrapper';
import { tokenParse } from 'shared/utils';
import ProfilePartnersCapacities from './capacities';
import ProfilePartnersSurvey from './survey';
import ProfilePartnersTerms from './terms';
import './ProfilePartners.scss';
import 'features/profile/ui/info/profile/ProfileInfo.scss'
import 'widgets/user-profile/partner/survey/ProfilePartnersSurvey.scss'

const partnerListAccess = [
	`Поставщик`,
	`Корпоративный поставщик`,
	`Прайс-лист с меткой "Под заказ"`,
	`Размещение прайс-листа`,
	'Стать агентом на год'
];

export function ensureHttps(url: string): string {
	if (!url) return url;
	// Проверяем, начинается ли URL с 'http://' или 'https://'
	if (!/^https?:\/\//i.test(url)) {
		// Если нет, добавляем 'https://'
		return `https://${url}`;
	}
	return url;
}

const BecomeSupplier = () => {
	const methods = useForm();

	const { createSupplier } = useSuppliersActions();
	const { data: partnerInfo, ...partnerInfoRest } = useMySupplierDetail();
	const { typesOptions } = useCompanyTypes();

	const { addLogo } = usePartnersActions();
	const { userData } = useGetUser();
	const { tariffName, isPending } = useGetTariff();
	const { is_boss } = tokenParse();

	const { addAlertMessage } = useAlertMessage();
	const [showOverlay, setShowOverlay] = useState<string | boolean>(false);

	const [isOpen, setIsOpen] = useState(false);

	const onCloseModal = () => {
		setIsOpen(false);
		if (isOpen) {
			methods.setValue('types', typesOptions[0]);
		}
	};

	const handlePartnerData = async (data: FieldValues) => {
		const distributors = data?.distributors?.map((item: any) => item.value);

		const manufacturers = data?.manufacturers?.map((item: any) => item.value);

		const logo = data.logo;

		const warehouseCitiesIds = data?.warehouse_cities_ids?.map(
			(item: any) => item.label
		);

		const countriesIds = data.countries?.map((item: any) => item?.value);

		const dataObject: TSupplier.Create = {
			name: data.name,
			type: data.types.value,
			site_url: ensureHttps(data?.site_url),
			email: data?.email,
			country_id: userData?.country?.id || 'RUS',
			city_id: data.city,
			description: data?.description,
			phone_number: data?.phone_number,
			countries_ids: countriesIds,
			warehouse_cities: warehouseCitiesIds,
			manufacturers: manufacturers,
			suppliers_ids: distributors
		};

		try {
			await createSupplier.mutateAsync(dataObject as TSupplier.Create);
			addAlertMessage('Заявка на регистрацию поставщика отправлена', 'info');
			if (logo) {
				await addLogo.mutateAsync(logo);
			}
		} catch (error: any) {
			addAlertMessage(error, 'error');
			console.log(error);
		}
	};

	const checkSub = () => {
		return partnerListAccess.includes(tariffName);
	};

	const isCoorpTariff = checkSub();

	const types = methods.watch('types')?.value as TSupplier.SupplerType;
	const typesName = methods.watch('types')?.label;

	// useEffect(() => {
	// 	if (
	// 		!['DISTRIBUTOR', 'MANUFACTURER', 'PARTNER'].includes(types) &&
	// 		!isCoorpTariff &&
	// 		!isPending &&
	// 		types
	// 	) {
	// 		setIsOpen(true);
	// 	}
	// }, [types, isCoorpTariff, isPending]);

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
						title='Страны и города'
						content={
							<ProfilePartnersTerms
								methods={methods}
								defaultData={partnerInfo}
							/>
						}
						number={<SecondNumber />}
					/>
					{![
						'WEB_STORE',
						'MANUFACTURER',
						'CHAIN_STORE',
						'WHOLE_SALER'
					].includes(types) && (
						<Dropdown
							title='Ваши компетенции'
							content={
								<ProfilePartnersCapacities
									methods={methods}
									isDealer={types === 'BRAND_DEALER'}
									defaultData={partnerInfo}
								/>
							}
							number={<ThirdNumber />}
						/>
					)}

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

				<PartnerPermissionModal
					isOpen={isOpen}
					onClose={onCloseModal}
					title={`Тип "${typesName}" можно приобрести на следующих тарифах:`}
					data={partnerListAccess}
				/>
			</div>
		</>
	);
};

export default BecomeSupplier;
