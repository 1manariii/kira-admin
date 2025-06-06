import { Layout } from 'shared/ui/layout';
import ProfileNav from 'widgets/user-profile/navigation';
import BecomePartners from 'widgets/user-profile/partner';

const AgentPage = () => {
    return (
        <Layout>
            <ProfileNav>
                <BecomePartners />
            </ProfileNav>
        </Layout>
    );
};

export default AgentPage;
