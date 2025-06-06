import clsx from 'clsx';
import { FC } from 'react';
import { Helmet } from 'react-helmet';
import { FaCheck } from 'react-icons/fa';
import { IoMdClose } from 'react-icons/io';
import { MdOutlinePendingActions } from 'react-icons/md';
import { TPayment } from '../../shared/services/types/payment.types';
import { Button } from '../../shared/ui/form/button';
import styles from './styles.module.scss';
import { Route } from '../../+types/root';

interface IProps {
	status: TPayment.TStatus;
	data?: TPayment.PaymentData;
	isTariff?: boolean;
}

const orderInfo = {
	COMPLETED: {
		title: 'Платеж выполнен',
		icon: <FaCheck />,
		className: styles.completed
	},
	IN_PROGRESS: {
		title: 'Платеж выполнен',
		icon: <FaCheck />,
		className: styles.completed
	},
	REJECTED: {
		title: 'Ошибка оплаты',
		icon: <IoMdClose />,
		className: styles.error
	},
	PENDING: {
		title: 'Проверка платежа...',
		icon: <MdOutlinePendingActions />,
		className: styles.pending
	},
	NEW: {
		title: 'Проверка платежа...',
		icon: <MdOutlinePendingActions />,
		className: styles.pending
	},
	PAID: {
		title: 'Проверка платежа...',
		icon: <MdOutlinePendingActions />,
		className: styles.pending
	}
} as const;

export function meta({}: Route.MetaArgs) {
  return [
	{ name: "report order status ", content: "order status" },
  ];
}

export const OrderStatus: FC<IProps> = ({ status, data, isTariff }) => {
	const { icon, title, className } = status
		? orderInfo[status] || orderInfo.PENDING
		: orderInfo.PENDING;

	const statusPending = ['PAID', 'NEW', 'PENDING'].includes(status) || !status;
	return (
		<>
			<div className={styles.wrapper}>
				<div className={styles.block}>
					<div className={clsx(styles.main, className)}>{icon}</div>
					<div className={styles.second}>{title}</div>
					{status === 'COMPLETED' ||
						(status === 'IN_PROGRESS' && (
							<p className={styles.info}>
								{isTariff ? (
									<>
										Оплата прошла успешна, тариф будет подключен в течении 5
										мину
									</>
								) : (
									<>
										Отчет будет отправлен на почту: <span>{data?.email}</span>
									</>
								)}
							</p>
						))}
					{status === 'REJECTED' && (
						<p className={styles.info}>
							Если это ошибка, вы можете написать нам на почту:
							<span> sales@kirapw.com</span>
						</p>
					)}
					{statusPending && (
						<p className={styles.info}>
							{isTariff
								? `Не закрывайте эту страницу, после проверки тариф будет подключен в течении 5 минут`
								: `
													Не закрывайте эту страницу, после проверки отчёт придёт вам на
							указанную электронную почту`}
						</p>
					)}

					{!statusPending && (
						<Button to={isTariff ? '/account/profile' : '/'}>
							{isTariff ? 'В личный кабинет' : 'На главную'}
						</Button>
					)}
				</div>
			</div>
		</>
	);
};
