import { Layout } from 'shared/ui/layout';
import ProfileNav from 'widgets/user-profile/navigation';
import RequestSuppliers from 'widgets/user-profile/request-suppliers';

const RequestSuppliersPage = () => {
    return (
        <Layout>
            <ProfileNav>
                <RequestSuppliers />
            </ProfileNav>
        </Layout>
    );
};

export default RequestSuppliersPage;
