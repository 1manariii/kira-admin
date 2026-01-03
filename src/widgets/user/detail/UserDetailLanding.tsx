import './UserDetailLanding.scss';
import { useNavigate, useParams } from 'react-router';
import { FC, useEffect, useState } from 'react';
import { Button } from 'shared/ui/form/button';
import { useForm } from 'react-hook-form';
import { Loader } from 'shared/ui/loader';
import { FirstNumber, SecondNumber } from 'assets/Numbers';
import Dropdown from 'shared/ui/dropdown';
import { SubscriptionContent } from './slices';
import { PersonalInformation } from './slices/PersonalInformation/PersonalInformation';
import AdminService from 'shared/services/admin.service';
import { useAlertMessage } from 'shared/hooks';
import { TAdmin } from 'shared/services/types/admin.types';

interface FormData {
    first_name: string;
    last_name: string;
    email: string;
    phone: string;
    telegram_id: string;
}

const genderOptions = [
    { value: 'male', label: 'Мужской' },
    { value: 'female', label: 'Женский' },
    { value: 'other', label: 'Другое' },
];

const tariffOptions = [
    { value: 'corporate_supplier', label: 'Корпоративный поставщик' },
    { value: 'standard', label: 'Стандартный' },
    { value: 'premium', label: 'Премиум' },
];

const UserDetailLanding: FC = () => {
    const { addAlertMessage } = useAlertMessage();
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();
    const [user, setUser] = useState<TAdmin.User | null>(null);
    const [userGender, setUserGender] = useState<TAdmin.User['gender']>(null);

    const [boughtDate, setBoughtDate] = useState('');
    const [boughtTime, setBoughtTime] = useState('');
    const [expiredDate, setExpiredDate] = useState('');
    const [expiredTime, setExpiredTime] = useState('');
    const [tariff, setTariff] = useState('');

    const {
        control,
        reset,
        handleSubmit,
        formState: { isSubmitting },
    } = useForm<FormData>();

    useEffect(() => {
        if (!id) return;

        const loadUser = async () => {
            try {
                const userData = await AdminService.getOneUser(Number(id));
                setUser(userData);

                reset({
                    first_name: userData.first_name ?? '',
                    last_name: userData.last_name ?? '',
                    email: userData.email,
                    phone: userData.phone_number ?? '',
                    telegram_id: userData.telegram_id?.toString() ?? '',
                });

                setUserGender(userData.gender);

                if (userData.subscription) {
                    const bought = new Date(userData.subscription.bought);
                    const expired = new Date(userData.subscription.expired_in);

                    setBoughtDate(bought.toISOString().split('T')[0]);
                    setBoughtTime(bought.toTimeString().slice(0, 5));
                    setExpiredDate(expired.toISOString().split('T')[0]);
                    setExpiredTime(expired.toTimeString().slice(0, 5));
                    setTariff(userData.subscription.tariff_name);
                }
            } catch (err) {
                console.error('Failed to load user', err);
                addAlertMessage('Не удалось загрузить пользователя', 'error');
                navigate('../users');
            }
        };

        loadUser();
    }, [id, reset, navigate, addAlertMessage]);

    if (!user) {
        return <Loader />;
    }

    const handleToggleChange = (field: keyof TAdmin.User, value: boolean) => {
        setUser(prev => (prev ? { ...prev, [field]: value } : null));
    };

    const handleGenderChange = (value: TAdmin.User['gender']) => {
        setUserGender(value);
        setUser(prev => (prev ? { ...prev, gender: value } : null));
    };

    const handleSubscriptionChange = (field: string, value: string) => {
        switch (field) {
            case 'boughtDate':
                setBoughtDate(value);
                break;
            case 'boughtTime':
                setBoughtTime(value);
                break;
            case 'expiredDate':
                setExpiredDate(value);
                break;
            case 'expiredTime':
                setExpiredTime(value);
                break;
            case 'tariff':
                setTariff(value);
                break;
        }
    };

    const onSubmit = handleSubmit(async (data) => {
        try {
            const payload: TAdmin.UpdateUserRequest = {
                first_name: data.first_name || null,
                last_name: data.last_name || null,
                email: data.email,
                phone_number: data.phone || null,
                telegram_id: data.telegram_id ? Number(data.telegram_id) : null,
                gender: userGender,
                is_superuser: user.is_superuser,
                is_staff: user.is_staff,
                is_verified: user.is_verified,
                is_boss: user.is_boss,
            };

            await AdminService.updateOneUser(user.id, payload);
            addAlertMessage('Пользователь успешно обновлён', 'success');
            navigate('../users');
        } catch (err: any) {
            console.error('Update failed', err);
            addAlertMessage(
                err.response?.data?.detail || 'Не удалось сохранить изменения',
                'error'
            );
        }
    });

    return (
        <div className="user-detail-landing__wrapper">
            <div className="user-detail-landing__body">
                <div className="user-detail-landing__header">
                    <span className="user-detail-landing__header-title">
                        Изменить пользователя <br />
                        {user.email}
                    </span>
                    <Button className="user-detail-landing__header-btn" to="./history">
                        История изменений
                    </Button>
                </div>
                <form onSubmit={onSubmit}>
                    <div className="user-detail-landing__content">
                        <Dropdown
                            title="Личные данные"
                            content={
                                <PersonalInformation
                                    control={control}
                                    user={user}
                                    userGender={userGender}
                                    handleGenderChange={handleGenderChange}
                                    handleToggleChange={handleToggleChange}
                                    genderOptions={genderOptions}
                                />
                            }
                            number={<FirstNumber />}
                            defaultValue={true}
                            showArrow={true}
                        />

                        <Dropdown
                            title="Подписка"
                            content={
                                <SubscriptionContent
                                    initialBoughtDate={boughtDate}
                                    initialBoughtTime={boughtTime}
                                    initialExpiredDate={expiredDate}
                                    initialExpiredTime={expiredTime}
                                    initialTariff={tariff}
                                    tariffOptions={tariffOptions}
                                    onChange={handleSubscriptionChange}
                                />
                            }
                            number={<SecondNumber />}
                            defaultValue={false}
                            showArrow={true}
                        />
                        <div className="user-detail-landing__content-actions">
                            <Button mode="contain" type="submit" disabled={isSubmitting}>
                                Сохранить
                            </Button>
                            <Button mode="outline" disabled={isSubmitting}>
                                Сохранить и продолжить редактирование
                            </Button>
                            <Button disabled={isSubmitting}>Удалить</Button>
                            <Button to="../users/add" disabled={isSubmitting}>
                                Сохранить и добавить другой объект
                            </Button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default UserDetailLanding;