import ProtectedRoute from 'app/providers/protected-route';
import ProfileInfo from 'features/profile/ui/info/profile';
import Layout from 'shared/ui/layout';
import ProfileNav from 'widgets/user-profile/navigation';
import 'app/styles/modal.scss'

const ProfilePage = () => {
	return (
		<Layout>
			<ProfileNav>
				<ProfileInfo />
			</ProfileNav>
		</Layout>
	);
};

export default ProfilePage;
