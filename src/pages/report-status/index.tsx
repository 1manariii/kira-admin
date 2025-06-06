import { useGetStatusPayment } from '../../features/report/api';
import NotFound from '../not-found';
import { FC } from 'react';
import { useQueryParams } from '../../shared/hooks';
import { Layout } from '../../shared/ui/layout';

import { OrderStatus } from '../../widgets/order-status';

interface IProps {
	isTariff?: boolean;
}
const ReportStatus: FC<IProps> = ({ isTariff }) => {
	const { order_id } = useQueryParams() || {};

	const { data, isError } = useGetStatusPayment(order_id);

	if (!order_id) return <NotFound />;

	return (
		<Layout isOtherDomain>
			<OrderStatus
				isTariff={isTariff}
				data={data}
				status={isError ? 'REJECTED' : data?.status || 'PENDING'}
			/>
		</Layout>
	);
};

export default ReportStatus;
