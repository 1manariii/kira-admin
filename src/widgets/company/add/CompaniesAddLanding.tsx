import './CompaniesAddLanding.scss';
import { useNavigate, useParams } from 'react-router';
import { FC, useState } from 'react';
import { Button } from 'shared/ui/form/button';
import { useForm } from 'react-hook-form';
import { Loader } from 'shared/ui/loader';
import { Input } from 'shared/ui/form/input';
import { Selector } from 'shared/ui';

interface Company {
    id?: number;
    inn: string;
    name: string;
    english_name: string | null;
    max_users: number;
    address: string | null;
    city: string;
    bank_name: string | null;
    bank_code: string | null;
    settlement_bill: string | null;
    speak_languages: string | null;
    correspond_languages: string | null;
    country_id: string;
    created_at: string;
    updated_at: string;
    users: {
        id: number;
        email: string;
        is_boss: boolean;
        first_name: string;
        last_name: string;
    }[];
    types: {
        id: number;
        name: string;
        key: string;
    }[];
    suppliers: any;
}

interface IProps { }

const CompaniesAddLanding: FC<IProps> = () => {
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();
    const [company, setCompany] = useState<Company | null>(null);
    const { control, reset } = useForm();

    const [newCompanyData, setNewCompanyData] = useState<Omit<Company, 'id' | 'created_at' | 'updated_at' | 'users' | 'types' | 'suppliers'>>({
        inn: '',
        name: '',
        english_name: null,
        max_users: 1,
        address: null,
        city: '',
        bank_name: null,
        bank_code: null,
        settlement_bill: null,
        speak_languages: null,
        correspond_languages: null,
        country_id: 'RUS',
    });

    const handleInputChange = (field: keyof Omit<Company, 'id' | 'created_at' | 'updated_at' | 'users' | 'types' | 'suppliers'>, value: string | number | null) => {
        setNewCompanyData(prev => ({ ...prev, [field]: value }));
    };

    if (!company) {
        if (id) {
            // Логика загрузки существующей компании по id
        } else {
            // При создании устанавливаем начальные значения
            setCompany({
                inn: '',
                name: '',
                english_name: null,
                max_users: 1,
                address: null,
                city: '',
                bank_name: null,
                bank_code: null,
                settlement_bill: null,
                speak_languages: null,
                correspond_languages: null,
                country_id: 'RUS',
                created_at: '',
                updated_at: '',
                users: [],
                types: [],
                suppliers: null
            });
        }
    }

    if (!company) {
        return <Loader />;
    }

    const countryOptions = [
        { value: 'RUS', label: 'Россия' },
        { value: 'AZE', label: 'Азербайджан' },
    ];

    return (
        <div className="company-create-landing__wrapper">
            <div className="company-create-landing__body">
                <div className='company-create-landing__header'>
                    <span className='company-create-landing__header-title'>
                        Создать компанию <br />
                    </span>
                </div>
                <div className="company-create-landing__content">
                    <div className="personal-information">
                        <div className="personal-information__content">
                            <Input
                                control={control}
                                name="inn"
                                label="ИНН"
                                onChange={(e) => handleInputChange('inn', e.target.value)}
                            />
                            <Input
                                control={control}
                                name="name"
                                label="Название"
                                onChange={(e) => handleInputChange('name', e.target.value)}
                            />
                            <Input
                                control={control}
                                name="english_name"
                                label="Название на английском"
                                onChange={(e) => handleInputChange('english_name', e.target.value || null)}
                            />
                            <Input
                                control={control}
                                name="city"
                                label="Город"
                                onChange={(e) => handleInputChange('city', e.target.value)}
                            />
                            <Input
                                control={control}
                                name="address"
                                label="Адрес"
                                onChange={(e) => handleInputChange('address', e.target.value || null)}
                            />
                            <Input
                                control={control}
                                name="max_users"
                                label="Максимальное количество пользователей"
                                type="number"
                                onChange={(e) => handleInputChange('max_users', Number(e.target.value))}
                            />
                            <Input
                                control={control}
                                name="bank_name"
                                label="Название банка"
                                onChange={(e) => handleInputChange('bank_name', e.target.value || null)}
                            />
                            <Input
                                control={control}
                                name="bank_code"
                                label="БИК/SWIFT"
                                onChange={(e) => handleInputChange('bank_code', e.target.value || null)}
                            />
                            <Input
                                control={control}
                                name="settlement_bill"
                                label="Расчётный счёт"
                                onChange={(e) => handleInputChange('settlement_bill', e.target.value || null)}
                            />
                            <Selector
                                label="Страна"
                                value={newCompanyData.country_id}
                                onChange={(value) => handleInputChange('country_id', value)}
                                options={countryOptions}
                            />
                            <b style={{ color: 'red' }}>
                                Когда подключу ручки, добавить сюда:
                                <ul>
                                    <li>Языки</li>
                                    <li>Типы</li>
                                </ul>
                            </b>
                        </div>
                    </div>
                    <div className='company-create-landing__content-actions'>
                        <Button mode='contain' to='../companies'>Сохранить(выходим в companies)</Button>
                        <Button mode='outline'>Сохранить и продолжить редактирование(остаемся тут)</Button>
                        <div></div>
                        <Button to='../companies/add'>Сохранить и добавить другой объект(открываем страницу создания компании)</Button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CompaniesAddLanding;