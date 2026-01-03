import './UsersAddLanding.scss';
import { useNavigate, useParams } from 'react-router';
import { FC, useState } from 'react';
import { Button } from 'shared/ui/form/button';
import { useForm } from 'react-hook-form';
import { Loader } from 'shared/ui/loader';
import { FirstNumber, SecondNumber } from 'assets/Numbers';
import Dropdown from 'shared/ui/dropdown';
import { SubscriptionContent } from './slices';
import { PersonalInformation } from './slices/PersonalInformation/PersonalInformation';

const genderOptions = [
    { value: 'male', label: 'Мужской' },
    { value: 'female', label: 'Женский' },
];

const tariffOptions = [
    { value: 'corporate_supplier', label: 'Корпоративный поставщик' },
    { value: 'standard', label: 'Стандартный' },
    { value: 'premium', label: 'Премиум' },
];

interface IProps { }

export interface User {
    id?: number; // ID не обязателен при создании
    email: string;
    phone_number: string;
    first_name: string;
    last_name: string;
    gender: string;
    telegram_id: string | null;
    is_superuser: boolean;
    is_staff: boolean;
    is_verified: boolean;
    is_boss: boolean;
    country_id: string;
    spoken_language_id: string;
    currency_id: string;
    company: {
        id: number;
        inn: string;
        name: string;
        created_at: string;
    };
    subscription: {
        id: number;
        bought: string;
        expired_in: string;
        is_demo: boolean;
        tariff_id: number;
        tariff_name: string;
    };
}

const UsersAddLanding: FC<IProps> = () => {
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();
    const [user, setUser] = useState<User | null>(null);
    const { control, reset } = useForm();
    const [userGender, setUserGender] = useState(''); // Оставляем пустым по умолчанию

    const [boughtDate, setBoughtDate] = useState('');
    const [boughtTime, setBoughtTime] = useState('');
    const [expiredDate, setExpiredDate] = useState('');
    const [expiredTime, setExpiredTime] = useState('');
    const [tariff, setTariff] = useState(''); // Оставляем пустым по умолчанию

    // Состояния для новых данных пользователя
    const [newUserData, setNewUserData] = useState<Omit<User, 'id' | 'company' | 'subscription'>>({
        email: '',
        phone_number: '',
        first_name: '',
        last_name: '',
        gender: '',
        telegram_id: null,
        is_superuser: false,
        is_staff: false,
        is_verified: false,
        is_boss: false,
        country_id: '',
        spoken_language_id: '',
        currency_id: '',
    });

    const handleToggleChange = (field: keyof Omit<User, 'id' | 'email' | 'phone_number' | 'first_name' | 'last_name' | 'gender' | 'telegram_id' | 'country_id' | 'spoken_language_id' | 'currency_id' | 'company' | 'subscription'>, value: boolean) => {
        setNewUserData(prev => ({ ...prev, [field]: value }));
    };

    const handleGenderChange = (value: string) => {
        setUserGender(value);
        setNewUserData(prev => ({ ...prev, gender: value }));
    };

    const handleInputChange = (field: keyof Omit<User, 'id' | 'company' | 'subscription' | 'is_superuser' | 'is_staff' | 'is_verified' | 'is_boss' | 'gender'>, value: string) => {
        setNewUserData(prev => ({ ...prev, [field]: value }));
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

    if (!user) {
        // Инициализация при создании - пользователь не загружается
        // Можно добавить логику загрузки если id передан (редактирование)
        if (id) {
            // Логика загрузки существующего пользователя по id
            // setUser(loadedUserFromApi);
            // setNewUserData({...loadedUser});
            // setUserGender(loadedUser.gender);
            // и т.д.
        } else {
            // При создании устанавливаем начальные значения
            setUser({
                email: '',
                phone_number: '',
                first_name: '',
                last_name: '',
                gender: '',
                telegram_id: null,
                is_superuser: false,
                is_staff: false,
                is_verified: false,
                is_boss: false,
                country_id: '',
                spoken_language_id: '',
                currency_id: '',
                company: {
                    id: 0,
                    inn: '',
                    name: '',
                    created_at: '',
                },
                subscription: {
                    id: 0,
                    bought: '',
                    expired_in: '',
                    is_demo: false,
                    tariff_id: 0,
                    tariff_name: '',
                }
            } as User);
        }
    }

    if (!user) {
        return <Loader />;
    }

    return (
        <div className="user-create-landing__wrapper">
            <div className="user-create-landing__body">
                <div className='user-create-landing__header'>
                    <span className='user-create-landing__header-title'>
                        Создать пользователя <br />
                        {/* Не отображаем email при создании */}
                    </span>
                    {/* Кнопка истории недоступна при создании */}
                </div>
                <div className="user-create-landing__content">
                    <Dropdown
                        title='Личные данные'
                        content={
                            <PersonalInformation
                                control={control}
                                user={user}
                                userGender={userGender}
                                handleGenderChange={handleGenderChange}
                                handleToggleChange={handleToggleChange}
                                handleInputChange={handleInputChange} // Передаем новый хендлер
                                genderOptions={genderOptions}
                                isNewUser={true} // Передаем флаг для создания
                            />
                        }
                        number={<FirstNumber />}
                        defaultValue={true}
                        showArrow={true}
                    />

                    <Dropdown
                        title='Подписка'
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
                    <div className='user-create-landing__content-actions'>
                        <Button mode='contain' to='../users'>Сохранить(выходим в users)</Button>
                        <Button mode='outline'>Сохранить и продолжить редактирование(остаемся тут)</Button>
                        <div></div>
                        <Button to='../users/add'>Сохранить и добавить другой объект(открываем страницу создания пользователя)</Button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default UsersAddLanding;