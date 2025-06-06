import SourcesStatistics from 'features/statistics/ui/sources-statistics';
import { Layout } from 'shared/ui/layout';
import ProfileNav from 'widgets/user-profile/navigation';

const SourcesStatisticsPage = () => {
    return (
        <Layout>
            <ProfileNav>
                <SourcesStatistics />
            </ProfileNav>
        </Layout>
    );
};

export default SourcesStatisticsPage;
