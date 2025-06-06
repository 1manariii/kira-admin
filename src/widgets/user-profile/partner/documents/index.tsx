import 'assets/input.scss';
import { usePartnersActions } from '../../../../features/partners/api/usePartnersActions';
import { FC, useEffect } from 'react';
import { UseFormReturn } from 'react-hook-form';
import { useAlertMessage } from '../../../../shared/hooks';
import { Input } from '../../../../shared/ui/form/input';
import { InputFile } from '../../../../shared/ui/form/input-file';
import './ProfilePartnersDocuments.css';

interface IProps {
	defaultData: any;
	methods: UseFormReturn<any, any, any>;
}

const ProfilePartnersDocuments: FC<IProps> = ({ defaultData, methods }) => {
	const {
		watch,
		control,
		formState: { errors }
	} = methods;

	const { addAlertMessage } = useAlertMessage();

	const { updatePartner, addFilePartner } = usePartnersActions();

	const handlePartnersDocuments = () => {
		const documents = defaultData?.files?.reduce((acc: any, item: any) => {
			const fileName = item.file.split(`files/${defaultData?.id}/`)[1];
			return {
				...acc,
				[item.type]: { name: decodeURIComponent(fileName) || '' }
			};
		}, {});

		methods.reset({
			...methods.getValues(),
			documents,
			documents_info: defaultData?.documents_info
		});
	};

	useEffect(() => {
		handlePartnersDocuments();
	}, [defaultData, methods]);

	const onSubmit = async () => {
		methods.trigger();

		await new Promise(resolve => setTimeout(resolve, 1000));
		const value = methods.getValues();
		const error = methods.formState.errors;

		const dataObject = {
			supplier: {
				documents_info: value.documents_info
			}
		};

		const files = Object.entries(value.files || {})
			.filter(([key, value]) => value)
			.map(([key, value]) => {
				return { type: key, file: value };
			});

		const isError = Object.keys(dataObject).find(item => {
			return error[item];
		});

		if (isError) return null;

		files.forEach(item =>
			//@ts-ignore
			addFilePartner.mutateAsync(item).catch(err => {
				addAlertMessage(err, 'error');
			})
		);
		try {
			//TODO функционал пока недоступен
			//@ts-ignore
			await updatePartner.mutateAsync(dataObject);

			addAlertMessage('Сохранено', 'success');
		} catch (error: any) {
			addAlertMessage(error, 'error');
		}
	};

	useEffect(() => {
		const { isPending, isSuccess } = addFilePartner;
		if (!isPending && isSuccess) {
			addAlertMessage('Сохранено', 'success');
		}
	}, [addFilePartner.isPending, addFilePartner.isSuccess]);

	return (
		<div className='documents-form'>
			<div className='inputs-row'>
				<Input
					control={control}
					id='documents.SSC'
					label='Укажите расчетный счет на поставку:'
					name={`documents.SSC.name`}
					// error={errors?.documents?.SSC?.name?.message}
					// rules={{ required: 'Обязательное поле для заполнения' }}
					placeholder='	Укажите расчетный счет на поставку:'
					info={`Укажите максимальную наценку на товар, которую вы хотели бы
									получить с клиента, но помните клиент может с Вами
									поторговаться, не отказывайте ему в этом удовольствии.`}
				/>

				<InputFile control={control} name='files.SSC' />
			</div>

			<div className='inputs-row'>
				<Input
					control={control}
					disabled
					label='Образец валютного контракта:'
					name={`documents.SCC.name`}
					placeholder='	Образец валютного контракта:'
					// error={errors?.documents?.SCC?.name?.message}
					// rules={{ required: 'Обязательное поле для заполнения' }}
					info={`Укажите максимальную наценку на товар, которую вы хотели бы
									получить с клиента, но помните клиент может с Вами
									поторговаться, не отказывайте ему в этом удовольствии.`}
				/>

				<InputFile control={control} name='files.SCC' />
			</div>

			<div className='inputs-row'>
				<Input
					control={control}
					label='Образец ордера'
					disabled
					name={`documents.SWA.name`}
					// error={errors?.documents?.SWA?.name?.message}
					placeholder='	Образец ордера'
					// rules={{ required: 'Обязательное поле для заполнения' }}
					info={`Укажите максимальную наценку на товар, которую вы хотели бы
									получить с клиента, но помните клиент может с Вами
									поторговаться, не отказывайте ему в этом удовольствии.`}
				/>
				<InputFile control={control} name='files.SWA' />
			</div>

			<div className='inputs-row'>
				<Input
					control={control}
					disabled
					label='Образец документов для таможни:'
					name={`documents.SCD.name`}
					placeholder='	Образец документов для таможни:'
					// rules={{ required: 'Обязательное поле для заполнения' }}
					// error={errors?.documents?.SCD?.name?.message}
					info={`Укажите максимальную наценку на товар, которую вы хотели бы
									получить с клиента, но помните клиент может с Вами
									поторговаться, не отказывайте ему в этом удовольствии.`}
				/>

				<InputFile control={control} name='files.SCD' />
			</div>

			<div className='textarea-block'>
				<Input
					control={control}
					label='Укажите по порядку закрывающие документы, которые предоставите
					заказчику:'
					name={`documents_info`}
					placeholder='Укажите по порядку закрывающие документы, которые предоставите
					заказчику:'
					textArea
				/>
			</div>
			{defaultData && (
				<div className='block-save'>
					<button className='btn' type='button' onClick={onSubmit}>
						Сохранить
					</button>
					{/* {!updatePartner.isPending && updatePartner.isSuccess && (
						<div className='date-save'>Сохранено:{currentDate()}</div>
					)} */}
				</div>
			)}
		</div>
	);
};

export default ProfilePartnersDocuments;
