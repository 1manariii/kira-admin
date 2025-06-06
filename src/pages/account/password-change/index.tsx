import { Layout } from 'shared/ui/layout';
import ProfileNav from 'widgets/user-profile/navigation';
import ProfilePassChange from 'widgets/user-profile/pass-change';

const PassChangePage = () => {
    return (
        <Layout>
            <ProfileNav>
                <ProfilePassChange />
            </ProfileNav>
        </Layout>
    );
};

export default PassChangePage;
