import { FC } from 'react';
import { Input } from 'shared/ui/form/input';
import { Selector, ToggleSwitch } from 'shared/ui';
import './PersonalInformation.scss';
import { User } from 'widgets/user/detail/UserDetailLanding';

interface PersonalInformationProps {
  control: any; // Типизируйте в соответствии с вашим useForm
  user: Pick<User, 'is_superuser' | 'is_staff' | 'is_verified' | 'is_boss'> | null; // Обновляем тип
  userGender: string;
  handleGenderChange: (value: string) => void;
  handleToggleChange: (field: keyof Omit<User, "id" | "email" | "phone_number" | "first_name" | "last_name" | "gender" | "telegram_id" | "country_id" | "spoken_language_id" | "currency_id" | "company" | "subscription">, value: boolean) => void
  genderOptions: { value: string; label: string }[];
  handleInputChange?: (field: keyof Omit<User, 'id' | 'company' | 'subscription' | 'is_superuser' | 'is_staff' | 'is_verified' | 'is_boss' | 'gender'>, value: string) => void; // Новый пропс
  isNewUser?: boolean; // Флаг для режима создания
}

export const PersonalInformation: FC<PersonalInformationProps> = ({
  control,
  user,
  userGender,
  handleGenderChange,
  handleToggleChange,
  genderOptions,
  handleInputChange, // Деструктурируем новый пропс
  isNewUser = false, // По умолчанию не создание
}) => {
  if (!user && !isNewUser) {
    return null; // Или компонент загрузки
  }

  return (
    <div className="personal-information">
      <div className="personal-information__content">
        <Input
          control={control}
          name="first_name"
          label="Имя"
          onChange={isNewUser && handleInputChange ? (e) => handleInputChange('first_name', e.target.value) : undefined}
        />
        <Input
          control={control}
          name="last_name"
          label="Фамилия"
          onChange={isNewUser && handleInputChange ? (e) => handleInputChange('last_name', e.target.value) : undefined}
        />
        <Input
          control={control}
          name="email"
          label="E-mail"
          onChange={isNewUser && handleInputChange ? (e) => handleInputChange('email', e.target.value) : undefined}
        />
        <Input
          control={control}
          name="phone"
          label="Номер телефона"
          onChange={isNewUser && handleInputChange ? (e) => handleInputChange('phone_number', e.target.value) : undefined}
        />
        <Input
          control={control}
          name="telegram_id"
          label="Telegram id"
          onChange={isNewUser && handleInputChange ? (e) => handleInputChange('telegram_id', e.target.value) : undefined}
        />
        <Selector
          label="Пол"
          value={isNewUser ? userGender : ''} // В режиме создания используем userGender
          onChange={handleGenderChange}
          options={genderOptions}
        />
        <ToggleSwitch
          label="Является ли супер пользователем?"
          checked={isNewUser ? false : user?.is_superuser ?? false}
          onChange={(val) => handleToggleChange('is_superuser', val)}
        />
        <ToggleSwitch
          label="Является ли сотрудником?"
          checked={isNewUser ? false : user?.is_staff ?? false}
          onChange={(val) => handleToggleChange('is_staff', val)}
        />
        <ToggleSwitch
          label="Является ли руководителем?"
          checked={isNewUser ? false : user?.is_boss ?? false}
          onChange={(val) => handleToggleChange('is_boss', val)}
        />
        <ToggleSwitch
          label="Email подтвержден?"
          checked={isNewUser ? false : user?.is_verified ?? false}
          onChange={(val) => handleToggleChange('is_verified', val)}
        />
        <b style={{ color: 'red' }}>
          Когда подключу ручки, добавить сюда:
          <ul>
            <li>Страну</li>
            <li>Компанию</li>
            <li>Компанию</li>
            <li>Язык</li>
            <li>Валюту</li>
          </ul>
        </b>
      </div>
    </div>
  );
};