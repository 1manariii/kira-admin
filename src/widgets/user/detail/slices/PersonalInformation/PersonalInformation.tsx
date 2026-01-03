import { FC } from 'react';
import { Control } from 'react-hook-form';
import { Input } from 'shared/ui/form/input';
import { Selector, ToggleSwitch } from 'shared/ui';
import './PersonalInformation.scss';
import { TAdmin } from 'shared/services/types/admin.types';

interface PersonalInformationProps {
  control: Control<{ 
    first_name: string; 
    last_name: string; 
    email: string; 
    phone: string; 
    telegram_id: string; 
  }>;
  user: TAdmin.User;
  userGender: TAdmin.User['gender'];
  handleGenderChange: (value: TAdmin.User['gender']) => void;
  handleToggleChange: (field: keyof TAdmin.User, value: boolean) => void;
  genderOptions: { value: string; label: string }[];
}

export const PersonalInformation: FC<PersonalInformationProps> = ({
  control,
  user,
  userGender,
  handleGenderChange,
  handleToggleChange,
  genderOptions,
}) => {
  return (
    <div className="personal-information">
      <div className="personal-information__content">
        <Input control={control} name="first_name" label="Имя" />
        <Input control={control} name="last_name" label="Фамилия" />
        <Input control={control} name="email" label="E-mail" />
        <Input control={control} name="phone" label="Номер телефона" />
        <Input
          control={control}
          name="telegram_id"
          label="Telegram ID"
          type="number"
          min="0"
          step="1"
        />
        <Selector
          label="Пол"
          value={userGender ?? ''}
          onChange={(value: string) => {
            // Пустое значение → null
            const genderValue = value === '' ? null : (value as TAdmin.User['gender']);
            handleGenderChange(genderValue);
          }}
          options={genderOptions}
        />
        <ToggleSwitch
          label="Суперпользователь"
          checked={user.is_superuser}
          onChange={(val) => handleToggleChange('is_superuser', val)}
        />
        <ToggleSwitch
          label="Сотрудник"
          checked={user.is_staff}
          onChange={(val) => handleToggleChange('is_staff', val)}
        />
        <ToggleSwitch
          label="Руководитель"
          checked={user.is_boss}
          onChange={(val) => handleToggleChange('is_boss', val)}
        />
        <ToggleSwitch
          label="Email подтверждён"
          checked={user.is_verified}
          onChange={(val) => handleToggleChange('is_verified', val)}
        />
      </div>
    </div>
  );
};