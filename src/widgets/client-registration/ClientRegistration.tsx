import { Button } from 'shared/ui/form/button';
import './ClientRegistration.scss';
import { useForm } from 'react-hook-form';
import { Input } from 'shared/ui/form/input';
import { CreateClientRequest } from 'shared/services/types/referral.types';
import { useAlertMessage } from 'shared/hooks';
import { useCreateClient } from 'features/referral/api';
import { useGetUser } from 'features/profile/api';
import { SmartLink } from 'shared/ui/smart-link';
import { CloseIconJSX } from 'shared/assets/svg/common';
import { useNavigate } from 'react-router';

interface FormValues {
    name: string;
    brand: string;
    email: string;
    phone: string;
    comment: string;
}

const ClientRegistration = () => {
    const { control, handleSubmit } = useForm<FormValues>();
    const { addAlertMessage } = useAlertMessage();
    const navigate = useNavigate()
    const { userData } = useGetUser()
    const { mutate, isPending } = useCreateClient({
        onSuccess: () => {
            addAlertMessage('Клиент успешно создан', 'success');
            console.log('Клиент успешно создан');
        },
        onError: (error: Error) => {
            // @ts-ignore
            addAlertMessage('Ошибка при создании:' + error.response.data.detail.reason, 'error');
            console.error("Ошибка при создании клиента:", error);
        },
    });

    const onSubmit = (data: FormValues) => {
        const [firstName, ...lastNameParts] = data.name.trim().split(' ');
        const lastName = lastNameParts.join(' ') || '';
        const payload: CreateClientRequest = {
            email: data.email,
            phone_number: data.phone,
            verify_url: window.location.host.includes('test') ? 'https://kiratest.ru/account/profile' : 'https://kira.pw/account/profile', // ← Замени при необходимости
            first_name: firstName,
            last_name: lastName,
        };

        mutate(payload);
    };

    return (
        <>
            <div className='client-registration__wrapper'>
                <div className='client-registration__body'>
                    <div className='client-registration__header'>
                        <h3 className='client-registration__title'>Зарегистрируйте нового клиента</h3>
                        <span className='client-registration__subtitle'>и получайте 25% с каждого его платежа</span>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)}>
                        <div className='client-registration__inputs'>
                            <Input
                                control={control}
                                name="name"
                                label='Имя и фамилия'
                                rules={{ required: 'Обязательное поле' }}
                            />
                            <Input
                                control={control}
                                name="email"
                                label='Email'
                                rules={{
                                    required: 'Обязательное поле',
                                    pattern: {
                                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                        message: 'Неверный формат email',
                                    },
                                }}
                            />
                            <Input
                                control={control}
                                name="phone"
                                label='Телефон'
                                rules={{ required: 'Обязательное поле' }}
                            />
                        </div>

                        <Button type="submit" disabled={isPending} style={{ marginTop: '12px' }}>
                            {isPending ? 'Регистрация...' : 'Зарегистрировать'}
                        </Button>
                    </form>
                </div>
            </div>
            {!userData && (
                <div className='profile-overlay fixed'>
                    <div className='profile-overlay-wrapper'>
                        <div className='profile-overlay-content'>
                            <p>
                                Необходимо
                                <SmartLink to='/login'> авторизоваться</SmartLink>
                            </p>
                        </div>
                        <div className='profile-overlay-close'>
                            <p>
                                <button onClick={() => navigate(-1)}>
                                    <CloseIconJSX />
                                </button>
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default ClientRegistration;