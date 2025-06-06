import { FC } from 'react';
import { Layout } from '../../shared/ui/layout';
import { ScrollRestoration } from '../../shared/utils/component';
import Suppliers from '../../widgets/suppliers';

interface IProps {
	isPartner?: boolean;
}
const SuppliersPage: FC<IProps> = ({ isPartner }) => {
	const savedScrollPosition = localStorage.getItem('scrollPosition');
	return (
		<Layout noScrollUp={!!savedScrollPosition}>
			<ScrollRestoration />
			<Suppliers isPartner={isPartner} />
		</Layout>
	);
};

export default SuppliersPage;
