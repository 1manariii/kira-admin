import './SubscriptionDetailLanding.scss';
import { useNavigate, useParams } from 'react-router';
import { FC, useEffect, useState } from 'react';
import { Button } from 'shared/ui/form/button';
import { useForm } from 'react-hook-form';
import { Loader } from 'shared/ui/loader';
import { Input } from 'shared/ui/form/input';
import { ToggleSwitch } from 'shared/ui';

interface UserSubscription {
  id: number;
  bought: string;
  expired_in: string;
  is_demo: boolean;
  tariff: {
    id: number;
    name: string;
  };
  user: {
    id: number;
    email: string;
    sub_start_at: string | null;
    sub_end_at: string | null;
    company: string | null;
  };
}

interface FormData {
  name: string;
  key: string;
  order_number: number;
}

const SubscriptionDetailLanding: FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [subscription, setSubscription] = useState<UserSubscription | null>(null);
  const { control, reset, handleSubmit, register } = useForm<FormData>();

  useEffect(() => {
    if (id) {
      const mockSubscription: UserSubscription = {
        id: parseInt(id),
        bought: "2025-09-30T18:27:11.202876",
        expired_in: "2025-12-29T18:27:11.202876",
        tariff: {
          id: 1,
          name: "Индивидуальный"
        },
        user: {
          id: 51,
          email: "individual@example.com",
          sub_start_at: null,
          sub_end_at: null,
          company: null
        },
        is_demo: false
      };
      setSubscription(mockSubscription);

      reset({
        name: mockSubscription.tariff.name,
        key: mockSubscription.tariff.id.toString(),
        order_number: mockSubscription.user.id,
      });
    }
  }, [id, reset]);

  if (!subscription) {
    return <Loader />;
  }

  const handleToggleChange = (value: boolean) => {
    setSubscription(prev => prev ? { ...prev, is_demo: value } : null);
  };

  const onSubmit = (data: FormData) => {
    console.log(data);
  };

  return (
    <div className="types-company-detail-landing__wrapper">
      <div className="types-company-detail-landing__body">
        <div className='types-company-detail-landing__header'>
          <span className='types-company-detail-landing__header-title'>
            Изменить подписку <br />
            {subscription.tariff.name}
          </span>
          <Button className='types-company-detail-landing__header-btn' to='./history'>История изменений</Button>
        </div>
        <div className="types-company-detail-landing__content">
          <div className="types-company-information">
            <div className="types-company-information__content">
              <Input
                control={control}
                name="name"
                label="Название"
              />
              <Input
                control={control}
                name="key"
                label="Ключ"
              />
              <Input
                control={control}
                name="order_number"
                label="Порядковый номер"
                type="number"
              />
              <ToggleSwitch
                label="Демо"
                checked={subscription.is_demo}
                onChange={handleToggleChange}
              />
            </div>
          </div>
          <div className='types-company-detail-landing__content-actions'>
            <Button mode='contain' onClick={handleSubmit(onSubmit)}>Сохранить</Button>
            <Button mode='outline'>Сохранить и продолжить редактирование</Button>
            <Button>Удалить</Button>
            <Button to='../types/add'>Сохранить и добавить другой объект</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionDetailLanding;