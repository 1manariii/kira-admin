import { useCompanyActions } from '../../../../company/api/useCompanyActions';
import { useReferralUrl, useUserActionById } from '../../../api';
import { FC, useEffect } from 'react';
import { FieldValues, useForm } from 'react-hook-form';
import { useAlertMessage } from '../../../../../shared/hooks';
import { TUser } from '../../../../../shared/services/types';
import { CodeCopy } from '../../../../../shared/ui/code-copy';
import { Button } from '../../../../../shared/ui/form/button';
import { FormWrapper } from '../../../../../shared/ui/form/form-wrapper';
import { Input } from '../../../../../shared/ui/form/input';
import { copyToClipboard } from '../../../../../shared/utils';
import './SocialSite.scss';

interface IProps {
	userData?: TUser.Data;
}

const SocialSite: FC<IProps> = ({ userData }) => {
	const methods = useForm();
	const { referralUrl } = useReferralUrl();

	const { addAlertMessage } = useAlertMessage();
	const { telegramConfirm } = useUserActionById();
	const { updateCompany } = useCompanyActions();

	const infoSubmit = async (data: FieldValues) => {
		console.log('Click tg btn')
		if (!userData?.id) {
			addAlertMessage('Необходимо заполнить профиль', 'error');
			return;
		}
		try {
			await telegramConfirm.mutateAsync({ code: data.code, id: userData!.id! });
			addAlertMessage('Код успешно подтвержден', 'success');
		} catch (error: any) {
			addAlertMessage(error, 'error');
		}
	};

	useEffect(() => {
		const { isPending, isSuccess } = updateCompany;
		if (!isPending && isSuccess) {
			addAlertMessage('Сохранено', 'success');
		}
	}, [updateCompany.isPending, updateCompany.isSuccess, updateCompany.error]);

	const copyUrl = async () => {
		try {
			if (referralUrl) {
				await copyToClipboard(referralUrl);
				addAlertMessage('Ссылка скопирована в буфер обмена', 'info');
			}
		} catch (error) {
			console.error(error);
		}
	};

	return (
		<FormWrapper
			methods={methods}
			onSubmit={infoSubmit}
			className='profileuser-form'
		>
			<div className='input-with-button'>
				<Input
					control={methods.control}
					name='code'
					label='Телеграм код'
					placeholder='Телеграм код'
					error={methods.formState.errors}
					className='input-telegram-code'
				/>
				<Button className='btn btn-in-input' type='submit' disabled={!methods.watch('code')} >
					Привязать
				</Button>
			</div>

			<p className='dropdown-warning'>
				Делитесь своей персональной реферальной ссылкой и получайте бонусы до
				25% от стоимости тарифа за покупку подписки по вашей рекомендации
			</p>
			<CodeCopy
				label='Реферальная ссылка'
				text={referralUrl}
				onCopy={copyUrl}
			/>
		</FormWrapper>
	);
};

export default SocialSite;
