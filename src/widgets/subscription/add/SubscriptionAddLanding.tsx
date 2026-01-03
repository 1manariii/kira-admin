import './SubscriptionAddLanding.scss';
import { useNavigate } from 'react-router';
import { FC, useState } from 'react';
import { Button } from 'shared/ui/form/button';
import { useForm } from 'react-hook-form';
import { Input } from 'shared/ui/form/input';
import { ToggleSwitch } from 'shared/ui';

interface CreateSubscriptionRequest {
  bought: string;
  expired_in: string;
  tariff_id: number;
  user_id: number;
  is_demo: boolean;
}

interface IProps { }

const SubscriptionAddLanding: FC<IProps> = () => {
    const navigate = useNavigate();
    const { control, handleSubmit, register } = useForm<CreateSubscriptionRequest>();

    const [formData, setFormData] = useState<CreateSubscriptionRequest>({
        bought: new Date().toISOString(),
        expired_in: new Date().toISOString(),
        tariff_id: 0,
        user_id: 0,
        is_demo: false,
    });

    const handleInputChange = (field: keyof CreateSubscriptionRequest, value: string | number | boolean) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleToggleChange = (value: boolean) => {
        setFormData(prev => ({ ...prev, is_demo: value }));
    };

    const onSubmit = (data: CreateSubscriptionRequest) => {
        console.log(data);
    };

    return (
        <div className="subscription-create-landing__wrapper">
            <div className="subscription-create-landing__body">
                <div className='subscription-create-landing__header'>
                    <span className='subscription-create-landing__header-title'>
                        Создать подписку
                    </span>
                </div>
                <div className="subscription-create-landing__content">
                    <div className="subscription-information">
                        <div className="subscription-information__content">
                            <Input 
                                control={control}
                                name="bought"
                                label="Дата покупки"
                                type="datetime-local"
                                onChange={(e) => handleInputChange('bought', e.target.value)}
                            />
                            <Input 
                                control={control}
                                name="expired_in"
                                label="Дата окончания"
                                type="datetime-local"
                                onChange={(e) => handleInputChange('expired_in', e.target.value)}
                            />
                            <Input 
                                control={control}
                                name="tariff_id"
                                label="ID тарифа"
                                type="number"
                                onChange={(e) => handleInputChange('tariff_id', Number(e.target.value))}
                            />
                            <Input 
                                control={control}
                                name="user_id"
                                label="ID пользователя"
                                type="number"
                                onChange={(e) => handleInputChange('user_id', Number(e.target.value))}
                            />
                            <ToggleSwitch
                                label="Демо"
                                checked={formData.is_demo}
                                onChange={handleToggleChange}
                            />
                        </div>
                    </div>
                    <div className='subscription-create-landing__content-actions'>
                        <Button mode='contain' onClick={handleSubmit(onSubmit)}>Создать</Button>
                        <Button mode='outline'>Создать и продолжить</Button>
                        <div></div>
                        <Button to='../tariff'>Назад</Button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default SubscriptionAddLanding;