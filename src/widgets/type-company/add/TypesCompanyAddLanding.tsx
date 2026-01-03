import './TypesCompanyAddLanding.scss';
import { useNavigate, useParams } from 'react-router';
import { FC, useState } from 'react';
import { Button } from 'shared/ui/form/button';
import { useForm } from 'react-hook-form';
import { Loader } from 'shared/ui/loader';
import { Input } from 'shared/ui/form/input';
import { ToggleSwitch } from 'shared/ui';

interface TypeCompany {
    id?: number;
    name: string;
    key: string;
    order_number: number;
    is_visible: boolean;
}

interface IProps { }

const TypesCompanyAddLanding: FC<IProps> = () => {
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();
    const [typeCompany, setTypeCompany] = useState<TypeCompany | null>(null);
    const { control, reset } = useForm();

    const [newTypeCompanyData, setNewTypeCompanyData] = useState<Omit<TypeCompany, 'id'>>({
        name: '',
        key: '',
        order_number: 0,
        is_visible: true,
    });

    const handleToggleChange = (value: boolean) => {
        setNewTypeCompanyData(prev => ({ ...prev, is_visible: value }));
    };

    const handleInputChange = (field: keyof Omit<TypeCompany, 'id' | 'is_visible'>, value: string | number) => {
        setNewTypeCompanyData(prev => ({ ...prev, [field]: value }));
    };

    if (!typeCompany) {
        if (id) {
            // Логика загрузки существующего типа по id
        } else {
            // При создании устанавливаем начальные значения
            setTypeCompany({
                name: '',
                key: '',
                order_number: 0,
                is_visible: true,
            });
        }
    }

    if (!typeCompany) {
        return <Loader />;
    }

    return (
        <div className="types-company-create-landing__wrapper">
            <div className="types-company-create-landing__body">
                <div className='types-company-create-landing__header'>
                    <span className='types-company-create-landing__header-title'>
                        Создать тип компании <br />
                    </span>
                </div>
                <div className="types-company-create-landing__content">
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
                                checked={newTypeCompanyData.is_visible}
                                onChange={handleToggleChange}
                            />
                        </div>
                    </div>
                    <div className='types-company-create-landing__content-actions'>
                        <Button mode='contain' to='../types'>Сохранить</Button>
                        <Button mode='outline'>Сохранить и продолжить редактирование</Button>
                        <div></div>
                        <Button to='../types/add'>Сохранить и добавить другой объект</Button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default TypesCompanyAddLanding;