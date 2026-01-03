import './CompaniesLanding.scss';
import { FC, useState, useEffect } from 'react';
import { Button } from 'shared/ui/form/button';
import AddSquareIcon from 'assets/AddSquareIcon';
import { Input } from 'shared/ui/form/input';
import { useForm } from 'react-hook-form';
import SearchIcon from 'features/profile/ui/source-static-modal/components/icons/SearchIcon';
import { CompaniesTable } from './slices';

interface Company {
    id: number;
    inn: string;
    name: string;
    created_at: string;
}

interface ApiResponse {
    count: number;
    results: Company[];
    num_pages: number;
}

interface IProps { }

const CompaniesLanding: FC<IProps> = () => {
    const { control } = useForm();
    const [companiesData, setCompaniesData] = useState<Company[]>([]);

    useEffect(() => {
        // Мокируем асинхронный вызов API
        const mockApiResponse: ApiResponse = {
            "count": 6,
            "results": [
                {
                    "id": 9,
                    "inn": "2312319766",
                    "name": "ООО \"МЭДЖИК\"",
                    "created_at": "2025-10-08T09:34:46.598628"
                },
                {
                    "id": 7,
                    "inn": "404040404013",
                    "name": "ООО \"МАК\"",
                    "created_at": "2025-07-23T11:59:39.065315"
                },
                {
                    "id": 4,
                    "inn": "7702423465",
                    "name": "ООО \"ЛАКОСТ\"",
                    "created_at": "2025-05-22T13:16:04.380963"
                },
                {
                    "id": 3,
                    "inn": "7727386818",
                    "name": "ООО \"ПИКСМУВ\"",
                    "created_at": "2025-05-22T08:51:51.857572"
                },
                {
                    "id": 2,
                    "inn": "1",
                    "name": "Prices",
                    "created_at": "2025-04-25T19:52:53.212211"
                },
                {
                    "id": 1,
                    "inn": "2342342342",
                    "name": "вапва",
                    "created_at": "2025-04-24T17:57:02.327655"
                }
            ],
            "num_pages": 1
        }

        setTimeout(() => {
            setCompaniesData(mockApiResponse.results);
        }, 500);
    }, []);

    return (
        <div className="companies-landing__wrapper">
            <div className="companies-landing__body">
                <div className='companies-landing__header'>
                    <span className='companies-landing__header-title'>
                        Выберите компания для изменения
                    </span>

                    <Button className='companies-landing__header-btn' to='./add'>Добавить компанию <AddSquareIcon width={25} height={25} /></Button>
                </div>
                <div className='companies-landing__search'>
                    <div className='companies-landing__search-wrapper'>
                        <Input control={control} name='search' startIcon={<SearchIcon />} />
                        <Button>Поиск</Button>
                    </div>
                </div>

                <div className='companies-landing__list'>
                    <CompaniesTable data={companiesData} />
                </div>

            </div>
        </div>
    )
}

export default CompaniesLanding;