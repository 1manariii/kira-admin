import { Layout } from 'shared/ui/layout';
import ProfileEmployees from 'widgets/user-profile/employees';
import ProfileNav from 'widgets/user-profile/navigation';

const EmployeesPage = () => {
    return (
        <Layout>
            <ProfileNav>
                <ProfileEmployees />
            </ProfileNav>
        </Layout>
    );
};

export default EmployeesPage;
