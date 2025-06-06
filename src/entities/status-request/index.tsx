import clsx from 'clsx';
import { FC } from 'react';
import { TSupplier } from '../../shared/services/types';
import styles from './status.request.module.scss';

interface IProps {
	status: Exclude<TSupplier.RequestStatus, 'PROCESSING'>;
}
export const StatusRequest: FC<IProps> = ({ status }) => {
	const obj = {
		COMPLETED: {
			styles: styles.success,
			text: 'Сделка состоялась'
		},
		ABORTED: {
			styles: styles.failed,
			text: 'Сделка не состоялась'
		}
	};

	if (!status) return;

	const statusInfo = obj[status];
	return (
		<div className={clsx(styles.wrapper, statusInfo?.styles)}>
			{statusInfo?.text}
		</div>
	);
};
