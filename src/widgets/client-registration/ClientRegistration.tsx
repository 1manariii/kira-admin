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
import { Loader } from 'shared/ui/loader';
import { FormWrapper } from 'shared/ui/form/form-wrapper';

// ——— Типы ———
interface FormValues {
    name: string;
    email: string;
    phone: string;
}

// ——— Вспомогательные функции ———
const parseFullName = (fullName: string): { firstName: string; lastName: string } => {
    const parts = fullName.trim().split(/\s+/); // разбиваем по пробелам (включая множественные)
    const firstName = parts[0] || '';
    const lastName = parts.slice(1).join(' ') || '';
    return { firstName, lastName };
};

const getVerifyUrl = (): string => {
    const isTest = window.location.host.includes('test');
    return isTest ? 'https://kiratest.ru/account/profile' : 'https://kira.pw/account/profile';
};

// ——— Компонент ———
const ClientRegistration = () => {
    const methods = useForm<FormValues>({
        defaultValues: {
            name: '',
            email: '',
            phone: '',
        },
    });
    const { control, handleSubmit, formState: { isSubmitting, errors } } = methods;
    console.log(errors)
    const { addAlertMessage } = useAlertMessage();
    const navigate = useNavigate();
    const { userData, isPending: isUserLoading } = useGetUser();
    const { mutate, isPending } = useCreateClient({
        onSuccess: () => {
            addAlertMessage('Клиент успешно создан', 'success');
        },
        onError: (error: unknown) => {
            let message = 'Неизвестная ошибка';

            if (error instanceof Error) {
                // Обычный Error — у него есть message
                message = error.message;
            }

            // Проверяем, похоже ли на AxiosError (наличие `response`)
            if (typeof error === 'object' && error !== null && 'response' in error) {
                const err = error as { response?: { data?: unknown } };
                const data = err.response?.data;

                // Теперь безопасно проверяем структуру data
                if (data && typeof data === 'object') {
                    // Варианты: ваш API возвращает `detail.reason`, `message`, `error`, `detail`
                    const detail = (data as any).detail;
                    if (typeof detail === 'string') {
                        message = detail;
                    } else if (detail && typeof detail === 'object') {
                        message = detail.reason || detail.message || message;
                    }

                    const fallbackMsg = (data as any).message || (data as any).error;
                    if (typeof fallbackMsg === 'string') {
                        message = fallbackMsg;
                    }
                }
            }

            addAlertMessage(`Ошибка при создании клиента: ${message}`, 'error');
            console.error('Ошибка при создании клиента:', error);
        }
    });

    const onSubmit = (data: FormValues) => {
        const { firstName, lastName } = parseFullName(data.name);
        console.log(data)
        const payload: CreateClientRequest = {
            email: data.email,
            phone_number: data.phone,
            verify_url: getVerifyUrl(),
            first_name: firstName,
            last_name: lastName,
        };
        mutate(payload);
    };

    return (
        <>
            <div className="client-registration__wrapper">
                <div className="client-registration__body">
                    <div className="client-registration__header">
                        <h3 className="client-registration__title">Зарегистрируйте нового клиента</h3>
                        <span className="client-registration__subtitle">
                            и получайте 25 % с каждого его платежа
                        </span>
                    </div>

                    <FormWrapper methods={methods} onSubmit={handleSubmit(onSubmit)}>
                        <div className="client-registration__inputs">
                            <Input
                                control={control}
                                name="name"
                                label="Имя и фамилия"
                                rules={{ required: 'Обязательное поле' }}
                                error={errors}
                            />
                            <Input
                                control={control}
                                name="email"
                                label="Email"
                                rules={{
                                    required: 'Обязательное поле',
                                    pattern: {
                                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                        message: 'Неверный формат email',
                                    },
                                }}
                                error={errors}
                            />
                            <Input
                                control={control}
                                name="phone"
                                label="Телефон"
                                rules={{ required: 'Обязательное поле' }}
                                error={errors}
                            />
                        </div>

                        <Button
                            type="submit"
                            // disabled={isPending || isSubmitting}
                            style={{ marginTop: '24px' }}
                        >
                            {isPending ? 'Регистрация...' : 'Зарегистрировать'}
                        </Button>
                    </FormWrapper>
                </div>
            </div>

            {!userData && (
                <div className="profile-overlay fixed">
                    <div className="profile-overlay-wrapper">
                        <div className="profile-overlay-content">
                            <p>
                                Необходимо <SmartLink to="/login">авторизоваться</SmartLink>
                            </p>
                        </div>
                        <button
                            type="button"
                            className="profile-overlay-close"
                            onClick={() => navigate(-1)}
                            aria-label="Закрыть"
                        >
                            <CloseIconJSX />
                        </button>
                    </div>
                </div>
            )}
        </>
    );
};

export default ClientRegistration;