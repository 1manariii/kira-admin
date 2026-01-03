import './TypesCompanyLanding.scss';
import { FC, useState, useEffect } from 'react';
import { Button } from 'shared/ui/form/button';
import AddSquareIcon from 'assets/AddSquareIcon';
import { Input } from 'shared/ui/form/input';
import { useForm } from 'react-hook-form';
import SearchIcon from 'features/profile/ui/source-static-modal/components/icons/SearchIcon';
import { TypesCompanyTable } from './slices';

interface TypeCompany {
    id: number;
    name: string;
    key: string;
    order_number: number;
    is_visible: boolean;
}

interface ApiResponse {
    count: number;
    results: TypeCompany[];
    num_pages: number;
}

interface IProps { }

const TypesCompanyLanding: FC<IProps> = () => {
    const { control } = useForm();
    const [typesData, setTypesData] = useState<TypeCompany[]>([]);

    useEffect(() => {
        // Мокируем асинхронный вызов API
        const mockApiResponse: ApiResponse = {
            "count": 9,
            "results": [
                {
                    "id": 8,
                    "name": "Агент",
                    "key": "AGENT",
                    "order_number": 0,
                    "is_visible": false
                },
                {
                    "id": 1,
                    "name": "Дистрибьютор",
                    "key": "DISTRIBUTOR",
                    "order_number": 1,
                    "is_visible": true
                },
                {
                    "id": 2,
                    "name": "Дилер бренда",
                    "key": "BRAND_DEALER",
                    "order_number": 2,
                    "is_visible": true
                },
                {
                    "id": 3,
                    "name": "Оптовый поставщик",
                    "key": "WHOLE_SALER",
                    "order_number": 3,
                    "is_visible": true
                },
                {
                    "id": 4,
                    "name": "Интернет-магазин",
                    "key": "CHAIN_STORE",
                    "order_number": 4,
                    "is_visible": true
                },
                {
                    "id": 5,
                    "name": "Интернет-Магазин",
                    "key": "WEB_STORE",
                    "order_number": 5,
                    "is_visible": true
                },
                {
                    "id": 6,
                    "name": "Производитель",
                    "key": "MANUFACTURER",
                    "order_number": 6,
                    "is_visible": true
                },
                {
                    "id": 10,
                    "name": "Интегратор",
                    "key": "INTEGRATOR",
                    "order_number": 8,
                    "is_visible": true
                },
                {
                    "id": 9,
                    "name": "Госорганизация",
                    "key": "GOSORGANIZATSIYA",
                    "order_number": 9,
                    "is_visible": false
                }
            ],
            "num_pages": 1
        }

        setTimeout(() => {
            setTypesData(mockApiResponse.results);
        }, 500);
    }, []);

    return (
        <div className="types-company-landing__wrapper">
            <div className="types-company-landing__body">
                <div className='types-company-landing__header'>
                    <span className='types-company-landing__header-title'>
                        Выберите тип компании для изменения
                    </span>

                    <Button className='types-company-landing__header-btn' to='./add'>Добавить тип <AddSquareIcon width={25} height={25} /></Button>
                </div>
                <div className='types-company-landing__search'>
                    <div className='types-company-landing__search-wrapper'>
                        <Input control={control} name='search' startIcon={<SearchIcon />} />
                        <Button>Поиск</Button>
                    </div>
                </div>

                <div className='types-company-landing__list'>
                    <TypesCompanyTable data={typesData} />
                </div>

            </div>
        </div>
    )
}

export default TypesCompanyLanding;