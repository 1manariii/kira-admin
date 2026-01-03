import './TariffLanding.scss';
import { FC, useState, useEffect } from 'react';
import { Button } from 'shared/ui/form/button';
import AddSquareIcon from 'assets/AddSquareIcon';
import { Input } from 'shared/ui/form/input';
import { useForm } from 'react-hook-form';
import SearchIcon from 'features/profile/ui/source-static-modal/components/icons/SearchIcon';
import { TariffTable } from './slices';

// 🔹 Основной тип — тариф (не подписка!)
interface Tariff {
    id: number;
    name: string;
    price: string;           // или number, если парсишь
    ordinal_number: number;
    sale: number;
    key_name: string;
}

interface SearchFormValues {
    search: string;
}

const TariffLanding: FC = () => {
    const { control, handleSubmit, reset } = useForm<SearchFormValues>({
        defaultValues: { search: '' },
    });

    const [tariffs, setTariffs] = useState<Tariff[]>([]);
    const [filteredTariffs, setFilteredTariffs] = useState<Tariff[]>([]);

    // 🔁 Загрузка мок-тарифов (заменить на API-запрос позже)
    useEffect(() => {
        const mockTariffs: Tariff[] = [
            {
                id: 1,
                name: 'Индивидуальный',
                price: '0.00',
                ordinal_number: 1,
                sale: 0,
                key_name: 'INDIVIDUAL',
            },
            {
                id: 2,
                name: 'Корпоративный',
                price: '6017.00',
                ordinal_number: 2,
                sale: 0,
                key_name: 'SUPPLIER',
            },
            {
                id: 3,
                name: 'Поставщик',
                price: '7517.00',
                ordinal_number: 3,
                sale: 0,
                key_name: 'CORPORATE',
            },
            {
                id: 4,
                name: 'Корпоративный поставщик',
                price: '9017.00',
                ordinal_number: 4,
                sale: 0,
                key_name: 'CORPORATE_SUPPLIER',
            },
            {
                id: 6,
                name: 'Стать агентом',
                price: '1300.00',
                ordinal_number: 5,
                sale: 0,
                key_name: 'AGENT',
            },
            {
                id: 7,
                name: 'Размещение прайс-листа',
                price: '4700.00',
                ordinal_number: 6,
                sale: 0,
                key_name: 'PRICE_LIST',
            },
        ];

        setTariffs(mockTariffs);
        setFilteredTariffs(mockTariffs);
    }, []);

    // 🔍 Поиск по названию тарифа
    const handleSearch = (data: SearchFormValues) => {
        const term = data.search.trim().toLowerCase();
        if (!term) {
            setFilteredTariffs(tariffs);
            return;
        }

        const result = tariffs.filter((tariff) =>
            tariff.name.toLowerCase().includes(term)
        );
        setFilteredTariffs(result);
    };

    // 🔁 Очистка поиска (опционально — удобно добавить)
    const handleClearSearch = () => {
        reset({ search: '' });
        setFilteredTariffs(tariffs);
    };

    return (
        <div className="tariff-landing__wrapper">
            <div className="tariff-landing__body">
                <div className="tariff-landing__header">
                    <span className="tariff-landing__header-title">
                        Выберите тариф для изменения
                    </span>
                    <Button className="tariff-landing__header-btn" to="./add">
                        Добавить тариф <AddSquareIcon width={25} height={25} />
                    </Button>
                </div>

                <div className="tariff-landing__search">
                    <div className="tariff-landing__search-wrapper">
                        <Input
                            control={control}
                            name="search"
                            placeholder="Поиск по названию тарифа..."
                            startIcon={<SearchIcon />}
                        />
                        <Button onClick={handleSubmit(handleSearch)}>Поиск</Button>
                        {/* Опционально: кнопка сброса */}
                        {/* <Button type="button" onClick={handleClearSearch} variant="text">
                            Сбросить
                        </Button> */}
                    </div>
                </div>

                <div className="tariff-landing__list">
                    <TariffTable data={filteredTariffs} />
                </div>
            </div>
        </div>
    );
};

export default TariffLanding;