import { FC } from 'react';
import { Layout } from '../../../shared/ui/layout';
import SuppliersDetail from '../../../widgets/suppliers/[id]';

interface IProps {
	name: string;
}

const SupplierPage:FC<IProps> = ({name}) => {
	return (
		<Layout>
			<SuppliersDetail name={name} />
		</Layout>
	);
};

export default SupplierPage;
