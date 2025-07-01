import { useGetCompany } from '../../../../features/company/api/useGetCompany';
import { usePartnersActions } from '../../../../features/partners/api/usePartnersActions';
import { useSupplierShortList } from '../../../../features/suppliers/api';
import { useGetCountries, useGetCurrencies } from '../../../../features/utils/api';
import { useGetUser } from '../../../../features/profile/api';
import moment from 'moment-timezone';
import { FC, useEffect, useRef, useState } from 'react';
import { UseFormReturn } from 'react-hook-form';
import { URL_SITE } from '../../../../shared/constants/constants';
import { useAlertMessage } from '../../../../shared/hooks';
import { REGEX_VERIFY } from '../../../../shared/regex';
import { TCommon, TSupplier } from '../../../../shared/services/types';
import { Checkbox } from '../../../../shared/ui/form/checkbox';
import { Input } from '../../../../shared/ui/form/input';
import { ReactSelect } from '../../../../shared/ui/form/react-select';
import { ReactSelectMulti } from '../../../../shared/ui/form/react-select-multi';
import { MyOptionType } from '../../../../shared/ui/form/types';
import { Button } from '../../../../shared/ui/form/button';
import { optionsDocument, optionsNdsSelect } from '../terms/constants';
import './ProfilePartnersSurvey.scss';

interface IProps {
	defaultData?: TSupplier.DataDetail;
	methods: UseFormReturn<any, any, any>;
}

const daysOfWeek = [
	{ label: 'Пн', value: '1' },
	{ label: 'Вт', value: '2' },
	{ label: 'Ср', value: '3' },
	{ label: 'Чт', value: '4' },
	{ label: 'Пт', value: '5' },
	{ label: 'Сб', value: '6' },
	{ label: 'Вс', value: '7' }
];

const ProfilePartnersSurvey: FC<IProps> = ({ defaultData, methods }) => {
	const {
		watch,
		control,
		formState: { errors }
	} = methods;
	const { addAlertMessage } = useAlertMessage();
	const { addLogo } = usePartnersActions();

	const { supplierData: dataDistributors } = useSupplierShortList({
		page: 1,
		page_size: 100,
		type: 'DISTRIBUTOR'
	});

	const { data: countries, countriesOptions } = useGetCountries();
	const { data: currencies } = useGetCurrencies();
	const { companyData, isPending } = useGetCompany();
	const { userData, isPending: isUserPending } = useGetUser();

	const { updatePartner } = usePartnersActions();
	const [currenciesData, setCurrenciesData] = useState<MyOptionType[]>([]);
	const [distributors, setDistributors] = useState<MyOptionType[]>([]);

	const [logo, setLogo] = useState<any>({});

	const inputFileRef = useRef<HTMLInputElement>(null);

	useEffect(() => {
		if (defaultData) {
			setLogo({ binary: defaultData.logo });
		}

		if (defaultData?.agent_info) {
			const distributorsDefault = defaultData.agent_info.suppliers?.map(
				item => ({
					label: item.name,
					value: item.id
				})
			);

			methods.reset({
				...methods.getValues(),
				distributors: distributorsDefault,
				countries_id: countriesOptions.map(v =>
					defaultData.countries_ids?.includes(v.value)
				)
			});
		}
	}, [defaultData, currenciesData, distributors, companyData?.settlement_bill]);

	const fillFromProfile = () => {
		if (userData) {
			methods.setValue('email', userData.email || '');
			methods.setValue('phone_number', userData.phone_number || '');

			const userCountryOption = countriesOptions.find(option => option.value === userData.country?.id);
			if (userCountryOption && !companyData) {
				methods.setValue('country', userCountryOption);
			}
		}
	};

	const infoSubmit = async () => {
		methods.trigger();

		if (logo?.file) {
			try {
				await addLogo.mutateAsync(logo.file);
			} catch (error: any) {
				addAlertMessage(error, 'error');
			}
		}

		await new Promise(resolve => setTimeout(resolve, 100));

		const error = methods.formState.errors;

		const value = methods.getValues();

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

		const supplierObj = {
			email: value?.email,
			phone_number: value?.phone_number,
			site_url: value?.site_url,
			description: value?.description,
			countries_ids: countriesIds,
			country_id: value?.country?.value
		};

		const nds = value?.nds?.map((v: TCommon.TOption) => v.value);

		const dataObject = {
			supplier: {
				...(companyData ? supplierObj : { name: value.name, ...supplierObj })
			},
			answer_time: value?.answer_time,
			product_delivery: value?.product_delivery,
			product_documents: value?.product_documents?.value,
			nds: nds,
			time_zone: moment.tz.guess(),
			surcharge: value?.surcharge,
			work_days: workdays
		};
		const isError = Object.keys(dataObject).find(item => {
			return error[item];
		});

		if (isError) return null;

		try {
			await updatePartner.mutateAsync(dataObject);
		} catch (err: any) {
			addAlertMessage(err, 'error');
		}
	};

	useEffect(() => {
		if (countries && currencies) {
			const currenciesResponseData = currencies?.map(i => {
				const foundFlag = countries?.find(k => k.id === i.country_id);
				return {
					value: i.country_id,
					label: i.id,
					flag: URL_SITE + foundFlag?.flag
				};
			});
			setCurrenciesData(currenciesResponseData);
		}
	}, [currencies, countries]);

	useEffect(() => {
		if (dataDistributors?.results) {
			const distributerList = dataDistributors.results.map(i => {
				return {
					value: i.id,
					label: i.name
				};
			});

			setDistributors(distributerList);
		}
	}, [JSON.stringify(dataDistributors.results)]);

	const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const file = e.target?.files?.[0];

		if (file) {
			const reader = new FileReader();
			reader.onload = event => {
				//@ts-ignore
				setLogo({ file: file, binary: event?.target.result });
				methods.setValue('logo', file);
			};

			reader.readAsDataURL(file);
		}
	};

	const handleRemoveImage = () => {
		setLogo({});

		if (inputFileRef.current) {
			//@ts-ignore
			inputFileRef!.current!.value = null;
		}
	};

	useEffect(() => {
		const { isPending, isSuccess } = updatePartner;
		if (!isPending && isSuccess) {
			addAlertMessage('Сохранено', 'success');
		}
	}, [updatePartner.isPending, updatePartner.isSuccess]);

	return (
		<>
			<div className='partner-form'>
				<Button
					className='fill-profile-button'
					type='button'
					onClick={fillFromProfile}
					disabled={isUserPending || !userData}
				>
					Заполнить из профиля
				</Button>
				<div className='upload-logo'>
					<div className='upload-logo__input'>
						<h4>Загрузите логотип</h4>
						<p>Минимальный размер изображения: 380х180</p>
						{logo.binary && (
							<div className='upload-logo__preview logo__preview-mob'>
								{<img src={logo.binary} loading='lazy' alt='Selected' />}
							</div>
						)}
						<div className='input-file'>
							{logo.file && (
								<p className='file-name'>
									{logo?.file?.name}
									<span className='remove-img' onClick={handleRemoveImage}>
										<svg
											width='10'
											height='10'
											viewBox='0 0 10 10'
											fill='none'
											xmlns='http://www.w3.org/2000/svg'
										>
											<path
												d='M9 1.00003L1.00003 9M1 1L8.99997 8.99997'
												stroke='#333333'
												strokeOpacity='0.4'
												strokeLinecap='round'
											/>
										</svg>
									</span>
								</p>
							)}
							<label>
								<input
									type='file'
									accept='image/*'
									onChange={handleImageChange}
									ref={inputFileRef}
								/>
								Прикрепите файл
								<i>
									<svg
										width='18'
										height='18'
										viewBox='0 0 18 18'
										fill='none'
										xmlns='http://www.w3.org/2000/svg'
									>
										<path
											d='M14.2579 9.82478C16.2474 7.92037 16.2474 4.83272 14.2579 2.92831C12.2683 1.0239 9.04267 1.0239 7.05314 2.92831M5.93813 13.3551L11.8563 7.69016C12.5668 7.01001 12.5668 5.90728 11.8563 5.22713C11.1457 4.54699 9.99372 4.54698 9.28317 5.22713L3.4079 10.851C2.05786 12.1433 2.05786 14.2385 3.4079 15.5308C4.75794 16.8231 6.94678 16.8231 8.29681 15.5308L11.2773 12.6778M2.25 7.52596L4.65157 5.22713'
											stroke='#333333'
											strokeWidth='1.5'
											strokeLinecap='round'
										/>
									</svg>
								</i>
							</label>
						</div>
					</div>

					<div className='upload-logo__preview'>
						{!logo.binary && <p>LOGO</p>}
						{logo.binary && (
							<img
								src={(defaultData?.logo ? URL_SITE : '') + logo.binary}
								loading='lazy'
								alt='Logo'
							/>
						)}
					</div>
				</div>
				{!companyData && (
					<>
						<Input
							control={control}
							name={`name`}
							label='Название компании'
							placeholder='Название компании'
							required
							error={errors}
							rules={{
								required: 'Обязательное поле для заполнения'
							}}
						/>
						<ReactSelect
							control={control}
							name='country'
							required
							label='Страна'
							options={countriesOptions}
							error={errors}
							rules={{ required: 'Обязательное поле для заполнения' }}
							disabled={!countriesOptions}
						/>
					</>
				)}
				<div className='select-block' id='distributor-field'>
					<p style={{ position: 'relative' }}>
						Страны, с которыми сотрудничаете <span>*</span>
						<div
							style={{ position: 'relative', width: '15px', height: '15px' }}
						></div>
					</p>
					<ReactSelectMulti
						control={control}
						options={countriesOptions}
						name='country_ids'
						label=''
						rules={{ required: 'Обязательное поле для заполнения' }}
						placeholder=''
						error={errors}
						disabled={!countriesOptions}
					/>
				</div>
				<>
					<div className='inputs-row'>
						<Input
							control={control}
							name='surcharge'
							label='Наценка или комиссия за услуги'
							placeholder='Наценка или комиссия за услуги'
							info='Агентский статус предпологает возможность выкупа через агента товара у определенного дистрибьютора.                                                                                                                                     Укажите максимальную наценку на товар, которую вы хотели бы получить с клиента, но помните клиент может с Вами поторговаться, не отказывайте ему в этом удовольствии.                           Сильно занизив % вы привлечете больше клиентов, но рискуете прибылью. Если сильно завысить % клиент может не обратится к Вам. Рекомендация KIRA - не ставить ниже 3% и не больше 10%.'
							error={errors}
							rules={{
								pattern: {
									value: REGEX_VERIFY.NUMBER,
									message: 'Укажите валидное значение'
								}
							}}
						/>

						<ReactSelect
							control={control}
							name='product_documents'
							label='Документы на товар'
							placeholder=''
							error={errors}
							rules={{ required: 'Обязательное поле для заполнения' }}
							required
							options={optionsDocument}
							info='Некоторые пользователи могут находится за границей и им потребуется ряд документов для прохождения таможни, в том числе такие данные как ГТД. Если вы сможете предоставить все нужные данные и подготовить документы укажите "С таможней"'
						/>
					</div>

					<div className='inputs-row'>
						<ReactSelect
							control={control}
							name='nds'
							label='НДС'
							placeholder=''
							error={errors}
							rules={{ required: 'Обязательное поле для заполнения' }}
							required
							options={optionsNdsSelect}
						/>
						<Input
							control={control}
							name='product_delivery'
							label='Доставка товара:'
							placeholder='Доставка товара:'
							required
							error={errors}
							info='Укажите регион доставки. К примеру если вы можете доставить товар только по г. Москве, так и укажите. Если вы можете отправлять товар по всей России или за рубеж, напишите об этом.'
							rules={{ required: 'Обязательное поле для заполнения' }}
						/>
					</div>

					<div className='inputs-row'>
						<Input
							control={control}
							name='phone_number'
							label='Номер телефона'
							required
							phone
							placeholder='Номер телефона'
							error={errors}
							rules={{
								required: 'Обязательное поле для заполнения',
								pattern: {
									message: 'Введите корректный номер телефона',
									value: REGEX_VERIFY.PHONE_REGEX
								}
							}}
						/>
						<Input
							control={control}
							name='site_url'
							label='Адрес сайта:'
							required
							placeholder='Адрес сайта:'
							error={errors}
							rules={{
								required: 'Обязательное поле для заполнения',
								pattern: {
									value: REGEX_VERIFY.URL_SITE,
									message: 'Укажите валидный адрес сайта'
								}
							}}
						/>
					</div>

					<div className='inputs-row'>
						<Input
							control={control}
							name='email'
							label='Email:'
							placeholder='Email:'
							required
							info='Укажите электронную почту для получения запросов от клиентов'
							error={errors}
							rules={{
								required: 'Обязательное поле для заполнения',
								pattern: {
									value: REGEX_VERIFY.EMAIL_REGEX,
									message: 'Укажите валидный email'
								}
							}}
						/>

						<Input
							control={control}
							name='answer_time'
							label='Время ответа на запрос:'
							required
							// type='time'
							// min='00:00'
							// max='23:59'
							placeholder='Время ответа на запрос:'
							info='Как быстро вы отвечаете на запросы, укажите время в часах или минутах. К примеру: 1 час или 30 мин.'
							error={errors}
							rules={{ required: 'Обязательное поле для заполнения' }}
						/>
					</div>

					<Input
						control={control}
						className='textarea-block'
						textArea
						name='description'
						label='О компании'
						placeholder='О компании'
						maxLength={300}
						info='Расскажите, чем занимается ваша компания и какие услуги предоставляет'
						error={errors}
					/>

					<div className={'workDays-container'}>
						<table className='workDays-table'>
							<tr>
								<th> Тип</th>

								{daysOfWeek.map((v, index) => (
									<th key={index}> {v.label}</th>
								))}
							</tr>
							<tr>
								<td>Рабочие дни:</td>
								{daysOfWeek.map((v, index) => (
									<td>
										<Checkbox
											control={methods.control}
											// label={v.label}
											name={`workDays.${v.value}`}
										/>
									</td>
								))}
							</tr>
						</table>
					</div>

					{defaultData && (
						<div className='block-save'>
							<button className='btn' type='button' onClick={infoSubmit}>
								Сохранить
							</button>
						</div>
					)}
				</>
			</div>
		</>
	);
};

export default ProfilePartnersSurvey;
