import clsx from 'clsx';
import { useHelpAction } from '../../../../features/help/api';
import { useGetUser } from '../../../../features/profile/api';
import { FieldValues, useForm } from 'react-hook-form';
import { Link } from 'react-router';
import { connectWomen } from '../../../../shared/assets/img/main';
import { useAlertMessage } from '../../../../shared/hooks';
import { Button } from '../../../../shared/ui/form/button';
import { FormWrapper } from '../../../../shared/ui/form/form-wrapper';
import { Input } from '../../../../shared/ui/form/input';
import styles from '../../main.module.scss';
import PhoneInput from 'react-phone-input-2';

export const ConnectMe = () => {
	const form = useForm();
	const { userData } = useGetUser();
	const { addAlertMessage } = useAlertMessage();
	const { sendFeedback } = useHelpAction();

	const onSendFeedBack = async (data: FieldValues) => {
		try {
			await sendFeedback.mutateAsync({
				fio: data.name,
				message: data.phone,
				theme: 'Свяжитесь со мной',
				email: userData?.email || 'test@test.ru'
			});
			addAlertMessage('Информация успешно отправлена', 'success');
		} catch (error: any) {
			addAlertMessage(error, 'error');
		}
	};
	return (
		<div className={styles.section}>
			<div className={clsx(styles.wrapperFull, styles.contactWrapper)}>
				<div className={'container'} style={{ position: 'relative' }}>
					<div className={styles.wrapperInfo}>
						<div className={styles.mainInfo}>
							<div className={styles.name}>остались вопросы?</div>
							<div className={styles.contact}>
								<FormWrapper methods={form} onSubmit={onSendFeedBack}>
									<div className={styles.formContact}>
										<Input
											control={form.control}
											name='name'
											noMargin
											mod='outline'
											label='Контактное лицо'
										/>
										<Input
											control={form.control}
											noMargin
											mod='outline'
											name='phone'
											label='Телефон'
										/>
										<Button mode='landing'>Свяжитесь со мной</Button>
									</div>
									<p>
										Нажимая на кнопку, я соглашаюсь c{' '}
										<Link target={'_blank'} to={'/privacy_policy/'}>
											политикой конфиденциальности
										</Link>{' '}
										и на обработку персональных данных
									</p>
								</FormWrapper>
							</div>
						</div>
						<div className={styles.secondInfo}>
							<img src={connectWomen} />
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};
