import { Layout } from 'shared/ui/layout';
import ProfileChat from 'widgets/chat/profile-chat';
import ProfileNav from 'widgets/user-profile/navigation';

const ChatPage = () => {
    return (
        <Layout>
            <ProfileNav>
                <ProfileChat />
            </ProfileNav>
        </Layout>
    );
};

export default ChatPage;
