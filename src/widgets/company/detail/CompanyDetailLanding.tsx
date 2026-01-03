import './CompanyDetailLanding.scss';
import { useNavigate, useParams } from 'react-router';
import { FC, useEffect, useState } from 'react';
import { Button } from 'shared/ui/form/button';
import { useForm } from 'react-hook-form';
import { Loader } from 'shared/ui/loader';
import { Input } from 'shared/ui/form/input';
import { Selector } from 'shared/ui';

interface Company {
    id: number;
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
    suppliers: any; // Типизируйте по необходимости
}

interface IProps { }

const CompanyDetailLanding: FC<IProps> = () => {
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();
    const [company, setCompany] = useState<Company | null>(null);
    const { control, reset } = useForm();

    useEffect(() => {
        if (id) {
            const mockCompany: Company = {
                "id": 1,
                "inn": "2342342342",
                "name": "вапва",
                "english_name": null,
                "max_users": 5,
                "address": null,
                "city": "ку",
                "bank_name": null,
                "bank_code": null,
                "settlement_bill": null,
                "speak_languages": null,
                "correspond_languages": null,
                "country_id": "AZE",
                "created_at": "2025-04-24T17:57:02.327655",
                "updated_at": "2025-04-24T17:57:16.212029",
                "users": [
                    {
                        "id": 4,
                        "email": "deemoonn@gmail.com",
                        "is_boss": true,
                        "first_name": "вап",
                        "last_name": "вап"
                    }
                ],
                "types": [
                    {
                        "id": 1,
                        "name": "Дистрибьютор",
                        "key": "DISTRIBUTOR"
                    }
                ],
                "suppliers": null
            };
            setCompany(mockCompany);

            // Сброс формы с начальными значениями компании, если нужно
            reset({
                name: mockCompany.name,
                inn: mockCompany.inn,
                english_name: mockCompany.english_name,
                city: mockCompany.city,
                address: mockCompany.address,
                bank_name: mockCompany.bank_name,
                bank_code: mockCompany.bank_code,
                settlement_bill: mockCompany.settlement_bill,
                // ... другие поля
            });
        }
    }, [id, reset]);

    if (!company) {
        return <Loader />;
    }

    const countryOptions = [
        { value: 'RUS', label: 'Россия' },
        { value: 'AZE', label: 'Азербайджан' },
        // ... другие страны
    ];

    return (
        <div className="company-detail-landing__wrapper">
            <div className="company-detail-landing__body">
                <div className='company-detail-landing__header'>
                    <span className='company-detail-landing__header-title'>
                        Изменить компанию <br />
                        {company.name}
                    </span>
                    <Button className='company-detail-landing__header-btn' to='./history'>История изменений</Button>
                </div>
                <div className="company-detail-landing__content">
                    <div className="personal-information">
                        <div className="personal-information__content">
                            <Input control={control} name="inn" label="ИНН" />
                            <Input control={control} name="name" label="Название" />
                            <Input control={control} name="english_name" label="Название на английском" />
                            <Input control={control} name="city" label="Город" />
                            <Input control={control} name="address" label="Адрес" />
                            <Input control={control} name="max_users" label="Максимальное количество пользователей" />
                            <Input control={control} name="bank_name" label="Название банка" />
                            <Input control={control} name="bank_code" label="БИК/SWIFT" />
                            <Input control={control} name="settlement_bill" label="Расчётный счёт" />
                            <Selector
                                label="Страна"
                                value={company.country_id}
                                onChange={() => { }} // Обновите при необходимости
                                options={countryOptions}
                            />
                            <b style={{ color: 'red' }}>
                                Когда подключу ручки, добавить сюда:
                                <ul>
                                    <li>Страну</li>
                                    <li>Руководитель:</li>
                                </ul>
                            </b>
                        </div>
                    </div>
                    <div className='company-detail-landing__content-actions'>

                        <Button mode='contain' to='../companies'>Сохранить</Button>
                        <Button to='../companies/add'>Сохранить и добавить другой объект</Button>
                        <Button>Удалить</Button>
                        <Button mode='outline'>Сохранить и продолжить редактирование</Button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CompanyDetailLanding;