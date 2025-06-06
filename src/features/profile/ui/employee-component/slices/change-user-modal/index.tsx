import { useUpdateUser } from '../../../../api';
import { FC, useEffect } from 'react';
import { FieldValues, useForm } from 'react-hook-form';
import { useAlertMessage } from '../../../../../../shared/hooks';
import { TCompany } from '../../../../../../shared/services/types';
import { FormWrapper } from '../../../../../../shared/ui/form/form-wrapper';
import { Input } from '../../../../../../shared/ui/form/input';
import { Modal } from '../../../../../../shared/ui/modal';

interface IProps {
	data: TCompany.EmployeesCompany;
	isOpen: boolean;
	onClose: () => void;
}

export const ChangeUserPopup: FC<IProps> = ({ isOpen, onClose, data }) => {
	const methods = useForm();
	const { addAlertMessage } = useAlertMessage();
	const { updateUserAsync } = useUpdateUser(data.id);

	const handlePopupClose = () => {
		onClose();
	};

	useEffect(() => {
		if (isOpen) {
			methods.reset({
				email: data.email,
				lastName: data.last_name,
				firstName: data.first_name
			});
		}
	}, [data, isOpen]);

	const changeEmployee = async (formData: FieldValues) => {
		const employeeData = {
			email: formData.email,
			last_name: formData.lastName,
			first_name: formData.firstName
		};

		try {
			await updateUserAsync(employeeData);
			handlePopupClose();
		} catch (error: any) {
			addAlertMessage(error, 'error');
		}
	};

	return (
		<Modal
			wrapperClassName='employees-popup-base'
			isOpen={isOpen}
			onCloseClickDocument
			onClose={handlePopupClose}
			title={'Редактировать сотрудника'}
		>
			<>
				<div className='tariff-popup-content'>
					<FormWrapper
						className='distributors-form'
						onSubmit={changeEmployee}
						methods={methods}
					>
						<Input
							control={methods.control}
							name='firstName'
							label='Имя'
							required
							error={methods.formState.errors}
							rules={{ required: 'Обязательное поле для заполнения' }}
						/>
						<Input
							control={methods.control}
							name='lastName'
							label='Фамилия'
							required
							error={methods.formState.errors}
							rules={{ required: 'Обязательное поле для заполнения' }}
						/>
						{/*<Input*/}
						{/*	control={methods.control}*/}
						{/*	name='email'*/}
						{/*	label='Email:'*/}
						{/*	placeholder='Email:'*/}
						{/*	required*/}
						{/*	error={methods.formState.errors}*/}
						{/*	rules={{*/}
						{/*		required: 'Обязательное поле для заполнения',*/}
						{/*		pattern: {*/}
						{/*			value: REGEX_VERIFY.EMAIL_REGEX,*/}
						{/*			message: 'Укажите валидный email'*/}
						{/*		}*/}
						{/*	}}*/}
						{/*/>*/}

						<button className='btn' type='submit'>
							Применить изменения
						</button>
					</FormWrapper>
				</div>
			</>
		</Modal>
	);
};
