// import 'assets/input.scss';
import { usePartnersActions } from '../../../../features/partners/api';
import { useManufactureList } from '../../../../features/product/api';
import { useGetUser } from '../../../../features/profile/api';
import { AddDistributorPopup } from '../../../../features/profile/ui/add-distributor-modal';
import { useSupplierShortList } from '../../../../features/suppliers/api';
import {
	useGetCities,
	useGetCountries,
	useGetCurrencies,
	useGetLanguages
} from '../../../../features/utils/api';
import { FC, useEffect, useState } from 'react';
import { useFieldArray, UseFormReturn } from 'react-hook-form';
import { useAlertMessage } from '../../../../shared/hooks';
import { TSupplier } from '../../../../shared/services/types';
import { Input } from '../../../../shared/ui/form/input';
import { ReactSelect } from '../../../../shared/ui/form/react-select';
import { ReactSelectMulti } from '../../../../shared/ui/form/react-select-multi';
import { MyOptionType } from '../../../../shared/ui/form/types';
import { PromptText } from '../../../../shared/ui/prompt-text';
import { optionsDocument, optionsNdsSelect } from './constants';
import './ProfilePartnersTerms.scss';

const daysOfWeek = [
	{ label: 'Пн', value: '1' },
	{ label: 'Вт', value: '2' },
	{ label: 'Ср', value: '3' },
	{ label: 'Чт', value: '4' },
	{ label: 'Пт', value: '5' },
	{ label: 'Сб', value: '6' },
	{ label: 'Вс', value: '7' }
];

interface IProps {
	defaultData?: TSupplier.DataDetail;
	methods: UseFormReturn<any, any, any>;
}

const ProfilePartnersTerms: FC<IProps> = ({ defaultData, methods }) => {
	const { userData } = useGetUser();

	const { citiesOptions } = useGetCities(
		userData?.spoken_language?.country_id,
		false
	);

	const {
		control,
		formState: { errors }
	} = methods;

	const { addAlertMessage } = useAlertMessage();
	const { updatePartner } = usePartnersActions();
	const { data: countries, countriesOptions } = useGetCountries();
	const { data: currencies } = useGetCurrencies();
	const { data: languages } = useGetLanguages();
	const { supplierOptions } = useSupplierShortList({
		page: 1,
		page_size: 100,
		type: 'DISTRIBUTOR'
	});

	const [languagesData, setLanguagesData] = useState<MyOptionType[]>([]);

	useEffect(() => {
		if (defaultData) {
			const partnerInfo = defaultData?.agent_info;

			const workDays = [
				null,
				...daysOfWeek.map(item => {
					if (partnerInfo?.work_days?.includes(+item.value)) return true;
					return false;
				})
			];

			const nds = optionsNdsSelect.filter(item =>
				partnerInfo?.nds?.includes(item.value)
			);

			const product_documents = optionsDocument.find(
				item => item.value === partnerInfo?.product_documents
			);

			const country = countriesOptions.find(
				item => item.value === defaultData.country_id
			);

			const countries_ids = countriesOptions.filter(item =>
				defaultData.countries_ids.includes(item.value)
			);

			methods.reset({
				...methods.getValues(),
				name: defaultData?.name,
				product_delivery: partnerInfo?.product_delivery,
				surcharge: defaultData?.agent_info?.surcharge,
				email: defaultData.email,
				phone_number: defaultData.phone_number,
				answer_time: partnerInfo?.answer_time,
				site_url: defaultData.site_url,
				description: defaultData.description,
				workDays: workDays,
				nds: nds,
				country,
				country_ids: countries_ids,
				product_documents: product_documents,
				city: defaultData?.city
			});
		}
	}, [defaultData, languagesData, citiesOptions]);

	useEffect(() => {
		if (countries && currencies && languages) {
			const languagesResponseData = languages?.map(i => {
				const foundFlag = countries.find(k => k.id === i.country_id);
				return {
					value: i.id,
					label: i.name,
					flag: foundFlag?.flag
				};
			});
			setLanguagesData(languagesResponseData);
		}
	}, [countries, currencies, languages]);

	const infoSubmit = async () => {
		methods.trigger();

		await new Promise(resolve => setTimeout(resolve, 100));

		const value = methods.getValues();
		const error = methods.formState.errors;

		const distributors = value?.distributors?.map((item: any) => item.value);
		const manufacturers = value?.manufacturers?.map((item: any) => ({
			manufacturer_id: item.manufacturer.value,
			status: item.status
		}));

		const dataObject = {
			supplier: {
				manufacturers
			},
			suppliers_ids: distributors
		};

		const isError = Object.keys(error).find(item => {
			return error[item];
		});

		if (isError) return null;

		try {
			await updatePartner.mutateAsync(dataObject);
			addAlertMessage('Сохранено', 'success');
		} catch (error: any) {
			addAlertMessage(error, 'error');
		}
	};

	const [isOpen, setIsOpen] = useState(false);

	const { manufactureOptions } = useManufactureList();

	useEffect(() => {
		if (defaultData) {
			const manufacturers =
				defaultData?.manufacturers?.map(item => {
					const manufacturer = manufactureOptions.find(
						v => v.value === item.id
					);
					return {
						status: item.status,
						manufacturer: manufacturer
					};
				}) || [];
			methods.reset({
				...methods.getValues(),
				manufacturers: manufacturers
			});
		}
	}, [defaultData, manufactureOptions]);

	const {
		fields: manufacturersFields,
		append: manufacturersOpen,
		remove: manufacturersRemove
	} = useFieldArray({
		control,
		name: 'manufacturers'
	});

	const addManufacturers = () => {
		manufacturersOpen({ manufacturer: '', status: '' });
	};

	const removeManufacturers = (id: number) => {
		manufacturersRemove(id);
	};

	return (
		<>
			<div className='select-block' id='distributor-field'>
				<p style={{ position: 'relative' }}>
					Выберите дистрибьюторов
					<div style={{ position: 'relative', width: '15px', height: '15px' }}>
						<PromptText
							text={`Выберите поставщиков с которыми вы работаете, если таковые
							отсутствуют в списке, отправить запрос на добавление.`}
						/>
					</div>
				</p>
				<ReactSelectMulti
					control={control}
					options={supplierOptions}
					name='distributors'
					placeholder=''
					error={errors}
				/>

				<div className='not-found-distributors'>
					<p>
						Не нашли дистрибьютора в списке? Отправьте нам запрос на добавление!
					</p>
					<button onClick={() => setIsOpen(!isOpen)} type='button'>
						Отправить запрос на добавление нового дистрибьютора
					</button>
				</div>
			</div>

			<div className='capacities-form'>
				<div
					style={{
						display: 'flex',
						alignItems: 'center',
						gap: '10px',
						paddingBottom: '1rem',
						paddingRight: '10px'
					}}
				>
					<p>Наличие агентских отношений с производителями</p>
					<div style={{ position: 'relative', width: '15px', height: '15px' }}>
						<PromptText
							text={
								'Укажите бренд + агентский статус, если они есть. Это поможет пользователю принять решение о сотрудничестве.'
							}
						/>
					</div>
				</div>

				{manufacturersFields?.map((input, index) => {
					return (
						<div key={index} className='inputs-row'>
							<ReactSelect
								control={control}
								name={`manufacturers.${index}.manufacturer`}
								label='Производитель'
								placeholder='Производитель'
								required
								// @ts-ignore
								error={errors?.manufacturers?.[index]?.manufacturer?.message}
								options={manufactureOptions}
								rules={{ required: 'Обязательное поле для заполнения' }}
							/>

							<Input
								control={control}
								name={`manufacturers.${index}.status`}
								label='Статус'
								required
								placeholder='Статус'
								// @ts-ignore
								error={errors?.manufacturers?.[index]?.status?.message}
								rules={{ required: 'Обязательное поле для заполнения' }}
							/>

							{manufacturersFields?.length && (
								<button
									type='button'
									className='remove-row'
									onClick={() => removeManufacturers(index)}
								>
									<svg
										width='9'
										height='9'
										viewBox='0 0 9 9'
										fill='none'
										xmlns='http://www.w3.org/2000/svg'
										preserveAspectRatio='none'
									>
										<path
											d='M8 1.00003L1.00003 8M1 1L7.99997 7.99997'
											stroke='#8A7DE7'
											strokeOpacity='1'
											strokeLinecap='round'
										/>
									</svg>
								</button>
							)}
						</div>
					);
				})}

				<div style={{ marginBottom: '1rem' }}>
					<button
						className='btn mobi-full'
						type='button'
						onClick={addManufacturers}
					>
						Добавить
					</button>
				</div>

				{defaultData && (
					<div className='block-save'>
						<button className='btn' type='button' onClick={infoSubmit}>
							Сохранить
						</button>
					</div>
				)}
			</div>

			<AddDistributorPopup isOpen={isOpen} onClose={() => setIsOpen(false)} />
		</>
	);
};

export default ProfilePartnersTerms;
