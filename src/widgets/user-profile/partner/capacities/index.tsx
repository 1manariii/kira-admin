import 'assets/input.scss';
import { usePartnersActions } from '../../../../features/partners/api/usePartnersActions';
import { useManufactureList } from '../../../../features/product/api';
import { FC, useEffect } from 'react';
import { useFieldArray, UseFormReturn } from 'react-hook-form';
import { useAlertMessage } from '../../../../shared/hooks';
import { TSupplier } from '../../../../shared/services/types';
import { Input } from '../../../../shared/ui/form/input';
import { ReactSelect } from '../../../../shared/ui/form/react-select';
import { PromptText } from '../../../../shared/ui/prompt-text';
import './ProfilePartnersCapacities.scss';

interface IProps {
	defaultData?: TSupplier.DataDetail;
	methods: UseFormReturn<any, any, any>;
}

const ProfilePartnersCapacities: FC<IProps> = ({ defaultData, methods }) => {
	const { manufactureOptions } = useManufactureList();
	const { addAlertMessage } = useAlertMessage();
	const {
		watch,
		control,
		formState: { errors }
	} = methods;

	const distributors = watch('distributors');

	const {
		fields: manufacturersFields,
		append: manufacturersOpen,
		remove: manufacturersRemove
	} = useFieldArray({
		control,
		name: 'manufacturers'
	});

	const { updatePartner } = usePartnersActions();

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

	const onSubmit = async () => {
		methods.trigger();

		await new Promise(resolve => setTimeout(resolve, 100));

		const value = methods.getValues();
		const error = methods.formState.errors;
		const dataObject = {
			supplier: {
				manufacturers: value?.manufacturers?.map((item: any) => ({
					manufacturer_id: item.manufacturer.value,
					status: item.status
				}))
			}
		};

		const isError = Object.keys(dataObject).find(item => {
			return error[item];
		});

		if (isError) return null;

		try {
			//TODO навести тут порядок
			//@ts-ignore
			await updatePartner.mutateAsync(dataObject);
			addAlertMessage('Сохранено', 'success');
		} catch (error: any) {
			addAlertMessage(error, 'error');
		}
	};

	const addManufacturers = () => {
		manufacturersOpen({ manufacturer: '', status: '' });
	};

	const removeManufacturers = (id: number) => {
		manufacturersRemove(id);
	};

	return (
		<>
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
						<button className='btn' type='button' onClick={onSubmit}>
							Сохранить
						</button>
					</div>
				)}
			</div>
		</>
	);
};

export default ProfilePartnersCapacities;
