import { Layout } from 'shared/ui/layout';
import ProfileNav from 'widgets/user-profile/navigation';
import BecomeSupplier from 'widgets/user-profile/supplier';

const SupplierPage = () => {
    return (
        <Layout>
            <ProfileNav>
                <BecomeSupplier />
            </ProfileNav>
        </Layout>
    );
};

export default SupplierPage;
