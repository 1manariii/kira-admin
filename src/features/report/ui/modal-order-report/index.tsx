import 'app/styles/modal.scss';
import { useReportActions } from '../../api';
import { useCheckFreeReport } from '../../api/useCheckFreeReport';
import { useRequestFreeReport } from '../../api/useRequestFreeReport';
import { FC, useEffect } from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';
import { Navigate } from 'react-router';
import { useAlertMessage, useOutsideClick } from '../../../../shared/hooks';
import { EMAIL_REGEX } from '../../../../shared/regex';
import { TReport } from '../../../../shared/services/types';
import { THelper } from '../../../../shared/services/types/help.types';
import { FormWrapper } from '../../../../shared/ui/form/form-wrapper';
import { Input } from '../../../../shared/ui/form/input';
import { getCurrentDomain } from '../../../../shared/utils';

interface IProps {
	isOpen?: boolean;
	onClose?: () => void;
	dataReport: TReport.CompanyReportData;
}

export const ModalOrderReport: FC<IProps> = ({
	isOpen,
	onClose,
	dataReport
}) => {
	const { createReport } = useReportActions();
	const methods = useForm();

	const { addAlertMessage } = useAlertMessage();

	const { ref } = useOutsideClick(onClose);

	const { data: accessData } = useCheckFreeReport()
	const { createFreeReport } = useRequestFreeReport();
	const onSubmit: SubmitHandler<THelper.FeedbackRequest> = async data => {
		if (accessData === 204) {
			try {
				const { data: response } = await createFreeReport.mutateAsync({
					...data,
					inn: dataReport.inn,
					fail_url: getCurrentDomain() + '/order',
					success_url: getCurrentDomain() + '/order'
				});

				window.location.href = `${getCurrentDomain()}/order?order_id=${response}`;
			} catch (err: any) {
				addAlertMessage(err, 'error');
			}
		} else {
			try {
				const { data: response } = await createReport.mutateAsync({
					...data,
					inn: dataReport.inn,
					fail_url: getCurrentDomain() + '/order',
					success_url: getCurrentDomain() + '/order'
				});

				window.location.href = response;
			} catch (error: any) {
				addAlertMessage(error, 'error');
			}
		}
		onClose?.();
	};

	useEffect(() => {
		if (!isOpen) {
			methods.reset({});
		}
	}, [isOpen]);

	return (
		<>
			<div className={`modal ${isOpen ? 'show' : 'hide'}`}>
				<div className='modal__window' ref={ref}>
					<div className='modal__header'>
						<div
							style={{
								display: 'flex',
								gap: '10px',
								flexDirection: 'column',
								width: '100%'
							}}
						>
							<p
								style={{
									display: 'flex',
									justifyContent: 'space-between',
									gap: '10px',
									textAlign: 'right'
								}}
							>
								Компания: <span>{dataReport?.name}</span>
							</p>
							<p
								style={{
									display: 'flex',
									justifyContent: 'space-between',
									gap: '10px',
									textAlign: 'right'
								}}
							>
								ИНН: <span>{dataReport?.inn}</span>
							</p>
						</div>
						<button className='modal__close' onClick={onClose}>
							<svg
								width='32'
								height='32'
								viewBox='0 0 32 32'
								fill='none'
								xmlns='http://www.w3.org/2000/svg'
							>
								<path
									d='M19.75 12.25L12.25 19.75M12.25 12.25L19.7499 19.75'
									stroke='#8A7DE7'
									strokeWidth='1.5'
									strokeLinecap='round'
								/>
								<path
									d='M31 16C31 23.0711 31 26.6066 28.8033 28.8033C26.6066 31 23.0711 31 16 31C8.92893 31 5.3934 31 3.1967 28.8033C1 26.6066 1 23.0711 1 16C1 8.92893 1 5.3934 3.1967 3.1967C5.3934 1 8.92893 1 16 1C23.0711 1 26.6066 1 28.8033 3.1967C30.2639 4.65731 30.7533 6.70983 30.9173 10'
									stroke='#8A7DE7'
									strokeWidth='1.5'
									strokeLinecap='round'
								/>
							</svg>
						</button>
					</div>
					<p
						style={{
							fontSize: '12px',
							paddingBottom: '20px',
							marginTop: '-20px'
						}}
					>
						Введите электронную почту <br />
						{accessData !== 204 ? 'После оплаты отчет ' : 'Отчет ' }будет отправлен на указанную почту
					</p>

					<div className='modal__form'>
						<FormWrapper methods={methods} onSubmit={onSubmit}>
							<Input
								control={methods.control}
								name='email'
								label='Email'
								required
								error={methods.formState.errors}
								rules={{
									required: 'Обязательное поле для заполнения',
									pattern: {
										value: EMAIL_REGEX,
										message: 'Укажите валидный email'
									}
								}}
							/>

							<button type='submit' className='btn'>
								{accessData === 204 ? (
									<>Получить полный отчет</>
								) : (
									<>Купить полный отчёт за 49 ₽</>
								)}
							</button>
						</FormWrapper>
					</div>
				</div>
			</div>
		</>
	);
};
