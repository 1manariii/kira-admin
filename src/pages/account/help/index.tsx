import { Layout } from 'shared/ui/layout';
import ProfileHelp from 'widgets/user-profile/help';
import ProfileNav from 'widgets/user-profile/navigation';

const HelpPage = () => {
    return (
        <Layout>
            <ProfileNav>
                <ProfileHelp />
            </ProfileNav>
        </Layout>
    );
};

export default HelpPage;
