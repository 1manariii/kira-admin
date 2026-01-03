import './TypesCompanyDetailLanding.scss';
import { useNavigate, useParams } from 'react-router';
import { FC, useEffect, useState } from 'react';
import { Button } from 'shared/ui/form/button';
import { useForm } from 'react-hook-form';
import { Loader } from 'shared/ui/loader';
import { Input } from 'shared/ui/form/input';
import { ToggleSwitch } from 'shared/ui';

interface TypeCompany {
    id: number;
    name: string;
    key: string;
    order_number: number;
    is_visible: boolean;
}

interface IProps { }

const TypesCompanyDetailLanding: FC<IProps> = () => {
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();
    const [typeCompany, setTypeCompany] = useState<TypeCompany | null>(null);
    const { control, reset } = useForm();

    useEffect(() => {
        if (id) {
            const mockTypeCompany: TypeCompany = {
                "id": 1,
                "name": "Дистрибьютор",
                "key": "DISTRIBUTOR",
                "order_number": 1,
                "is_visible": true
            };
            setTypeCompany(mockTypeCompany);

            reset({
                name: mockTypeCompany.name,
                key: mockTypeCompany.key,
                order_number: mockTypeCompany.order_number,
            });
        }
    }, [id, reset]);

    if (!typeCompany) {
        return <Loader />;
    }

    const handleToggleChange = (value: boolean) => {
        setTypeCompany(prev => prev ? { ...prev, is_visible: value } : null);
    };

    const handleInputChange = (field: keyof Omit<TypeCompany, 'id' | 'is_visible'>, value: string | number) => {
        setTypeCompany(prev => prev ? { ...prev, [field]: value } : null);
    };

    return (
        <div className="types-company-detail-landing__wrapper">
            <div className="types-company-detail-landing__body">
                <div className='types-company-detail-landing__header'>
                    <span className='types-company-detail-landing__header-title'>
                        Изменить тип компании <br />
                        {typeCompany.name}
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
                                onChange={(e) => handleInputChange('name', e.target.value)} 
                            />
                            <Input 
                                control={control} 
                                name="key" 
                                label="Ключ" 
                                onChange={(e) => handleInputChange('key', e.target.value)} 
                            />
                            <Input 
                                control={control} 
                                name="order_number" 
                                label="Порядковый номер" 
                                type="number"
                                onChange={(e) => handleInputChange('order_number', Number(e.target.value))} 
                            />
                            <ToggleSwitch
                                label="Видимость"
                                checked={typeCompany.is_visible}
                                onChange={handleToggleChange}
                            />
                        </div>
                    </div>
                    <div className='types-company-detail-landing__content-actions'>
                        <Button mode='contain' to='../types'>Сохранить</Button>
                        <Button mode='outline'>Сохранить и продолжить редактирование</Button>
                        <Button>Удалить</Button>
                        <Button to='../types/add'>Сохранить и добавить другой объект</Button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default TypesCompanyDetailLanding;