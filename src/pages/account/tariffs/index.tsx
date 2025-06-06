import { Layout } from 'shared/ui/layout';
import ProfileNav from 'widgets/user-profile/navigation';
import ProfileTariffs from 'widgets/user-profile/tarrifs';

const TariffsPage = () => {
    return (
        <Layout>
            <ProfileNav>
                <ProfileTariffs />
            </ProfileNav>
        </Layout>
    );
};

export default TariffsPage;
