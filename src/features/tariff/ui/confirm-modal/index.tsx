import clsx from 'clsx';
import 'features/profile/ui/popup-profile/Popup.scss';
import { useGetTariff } from '../../api/useGetTariff';
import { useTariffsActions } from '../../api/useTariffsActions';
import { FC, useState } from 'react';
import { CiCreditCard1 } from 'react-icons/ci';
import { RiBillLine } from 'react-icons/ri';
import 'reactjs-popup/dist/index.css';
import { useAlertMessage } from '../../../../shared/hooks';
import { TUser } from '../../../../shared/services/types';
import { TSubscription } from '../../../../shared/services/types/subscription.types';
import { Modal } from '../../../../shared/ui/modal';
import { getCurrentDomain } from '../../../../shared/utils';
import styles from './confirm-modal.module.scss';

interface IProps {
	data: TSubscription.DataTariff;
	type?: string;
	months: 1 | 3 | 6 | 12;
	isOpen: boolean;
	onClose?: () => void;
	isOwnerCompany?: boolean;
	bossData?: TUser.Data;
}

const formatMonthsPeriod = (months: number): string => {
	if (months === 1) return '1 месяц';
	if (months >= 2 && months <= 4) return `${months} месяца`;
	return `${months} месяцев`;
};

export const ConfirmModalTariff: FC<IProps> = ({
	data,
	months,
	isOpen,
	onClose,
	bossData,
	isOwnerCompany,
	type
}) => {
	const [isOpenPaid, setIsOpenPaid] = useState(false);
	const { tariffName: tariff } = useGetTariff();

	const isTariffFree = tariff === 'Бесплатный';

	const [step, setStep] = useState(0 | 1);

	const { addAlertMessage } = useAlertMessage();
	const { updateTariff, requestTariff, paidTariff } = useTariffsActions();
	const tariffData = {
		tariff_id: data?.id,
		months: months || 1
	};

	// useLayoutEffect(() => {
	// 	if (!isTariffFree) {
	// 		setStep(0);
	// 	} else {
	// 		setStep(1);
	// 	}
	// }, [isTariffFree]);

	const onUpdateTariff = async () => {
		if (isTariffFree) {
			onClose?.();
			setIsOpenPaid(true);
			return;
		}
		try {
			if (type === 'new_subscription' || !isTariffFree) {
				await updateTariff.mutateAsync(tariffData);
			} else {
				await requestTariff.mutateAsync(tariffData);
			}

			await addAlertMessage(
				`Проверьте почту, мы отправили вам письмо с инструкцией`,
				'info'
			);
			onClose?.();
			setIsOpenPaid(false);
		} catch (error: any) {
			await addAlertMessage(error, 'error');
		}
	};

	const onPaidTariff = async () => {
		try {
			const { data: res } = await paidTariff.mutateAsync({
				data: tariffData,
				urls: {
					fail_url: getCurrentDomain() + '/order',
					success_url: getCurrentDomain() + '/order'
				}
			});

			onClose?.();

			window.location.href = res;
		} catch (error: any) {
			await addAlertMessage(error, 'error');
		}
	};

	const title = `Вы уверены, что хотите ${
		isTariffFree ? 'выбрать тариф' : 'сменить на тариф '
	} ${data?.name}?`;

	return (
		<>
			<Modal
				onCloseClickDocument={isOpenPaid}
				isOpen={isOpen}
				wrapperClassName='delete-popup-base'
				onClose={() => onClose?.()}
				maxWidth={600}
				title={step === 0 ? 'Выберите способ оплаты' : title}
			>
				<div>
					<div>
						{bossData && !isOwnerCompany && (
							<>
								<p className='delete-popup-contact'>
									{bossData?.first_name} {bossData?.last_name}
									<a href={`mailto:${bossData?.email}`}> ({bossData?.email})</a>
								</p>
							</>
						)}
						{step !== 0 && (
							<p className={styles.periodInfo}>
								Срок подключения: <strong>{formatMonthsPeriod(months)}</strong>
							</p>
						)}
						<form
							onSubmit={e => {
								e.preventDefault();
								// setStep(0);
								onClose?.();
								setIsOpenPaid(true);

								// onUpdateTariff();
							}}
							className='delete-form'
						>
							{isOwnerCompany ? (
								<>
									{step === 0 ? (
										<>
											<div className={clsx('delete-form', styles.list)}>
												<div onClick={onUpdateTariff}>
													Оплата по счету <></>
													<RiBillLine />
												</div>
												<div onClick={onPaidTariff}>
													Банковской картой
													<CiCreditCard1 />
												</div>
											</div>
										</>
									) : (
										<>
											<button className='btn' type='button' onClick={onClose}>
												Нет
											</button>
											<button className='btn' type='submit'>
												Да
											</button>
										</>
									)}
								</>
							) : (
								<button className='btn' type='button' onClick={onClose}>
									Ок
								</button>
							)}
						</form>
					</div>
				</div>
			</Modal>

			<Modal
				isOpen={isOpenPaid}
				onClose={() => setIsOpenPaid(false)}
				maxWidth={600}
				title={'Выберите способ оплаты'}
			>
				<div className={clsx('delete-form', styles.list)}>
					<>
						<div onClick={onUpdateTariff}>
							Оплата по счету
							<RiBillLine />
						</div>
						<div onClick={onPaidTariff}>
							Банковской картой
							{/* <CiCreditCard1 /> */}
						</div>
					</>
				</div>
			</Modal>
		</>
	);
};
