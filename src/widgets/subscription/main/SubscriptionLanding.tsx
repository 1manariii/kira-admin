import './SubscriptionLanding.scss';
import { FC, useState, useEffect } from 'react';
import { Button } from 'shared/ui/form/button';
import AddSquareIcon from 'assets/AddSquareIcon';
import { Input } from 'shared/ui/form/input';
import { useForm, Controller } from 'react-hook-form'; // добавим Controller
import SearchIcon from 'features/profile/ui/source-static-modal/components/icons/SearchIcon';
import { SubscriptionTable } from './slices';

// 🔹 Исправленный тип: подписка пользователя, а не "тип компании"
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

// interface TypeCompany оставлен как есть, но не используется — убери его, если не нужен
interface TypeCompany {
    id: number;
    name: string;
    key: string;
    order_number: number;
    is_visible: boolean;
}

interface ApiResponse {
    count: number;
    results: UserSubscription[];
    num_pages: number;
}

interface IProps { }

interface SearchFormValues {
    search: string;
}

const SubscriptionLanding: FC<IProps> = () => {
    const { control, handleSubmit } = useForm<SearchFormValues>({
        defaultValues: { search: '' },
    });

    const [subscriptions, setSubscriptions] = useState<UserSubscription[]>([]);
    const [filteredSubscriptions, setFilteredSubscriptions] = useState<UserSubscription[]>([]);

    // 🔁 Инициализация с мок-данными
    useEffect(() => {
        const mockApiResponse: ApiResponse = {
            count: 5,
            results: [
                {
                    id: 57,
                    bought: '2025-09-30T18:27:11.202876',
                    expired_in: '2025-12-29T18:27:11.202876',
                    tariff: { id: 1, name: 'Индивидуальный' },
                    user: { id: 51, email: 'individual@example.com', sub_start_at: null, sub_end_at: null, company: null },
                    is_demo: false,
                },
                {
                    id: 7,
                    bought: '2025-05-19T11:54:07',
                    expired_in: '2026-05-19T11:54:07',
                    tariff: { id: 4, name: 'Корпоративный поставщик' },
                    user: { id: 2, email: '123@123.com', sub_start_at: null, sub_end_at: null, company: null },
                    is_demo: true,
                },
                {
                    id: 13,
                    bought: '2025-05-23T14:06:18',
                    expired_in: '2026-05-23T14:06:19',
                    tariff: { id: 4, name: 'Корпоративный поставщик' },
                    user: { id: 1, email: 'ksred0121@gmail.com', sub_start_at: null, sub_end_at: null, company: null },
                    is_demo: false,
                },
                {
                    id: 23,
                    bought: '2025-06-02T12:03:46.637646',
                    expired_in: '2026-06-02T12:03:46.637646',
                    tariff: { id: 1, name: 'Индивидуальный' },
                    user: { id: 8, email: 'lotovi8703@pricegh.com', sub_start_at: null, sub_end_at: null, company: null },
                    is_demo: false,
                },
                {
                    id: 56,
                    bought: '2025-09-30T18:24:13.684395',
                    expired_in: '2026-09-25T18:24:13.684395',
                    tariff: { id: 2, name: 'Корпоративный' },
                    user: { id: 50, email: 'corporate@example.com', sub_start_at: null, sub_end_at: null, company: null },
                    is_demo: false,
                },
            ],
            num_pages: 1,
        };

        setSubscriptions(mockApiResponse.results);
        setFilteredSubscriptions(mockApiResponse.results);
    }, []);

    // 🔍 Обработчик поиска (по email или названию тарифа)
    const handleSearch = (data: SearchFormValues) => {
        const term = data.search.trim().toLowerCase();
        if (!term) {
            setFilteredSubscriptions(subscriptions);
            return;
        }

        const result = subscriptions.filter(
            (sub) =>
                sub.user.email.toLowerCase().includes(term) ||
                sub.tariff.name.toLowerCase().includes(term)
        );
        setFilteredSubscriptions(result);
    };

    return (
        <div className="subscription-landing__wrapper">
            <div className="subscription-landing__body">
                <div className="subscription-landing__header">
                    <span className="subscription-landing__header-title">
                        Выберите подписку для изменения
                    </span>
                    <Button className="subscription-landing__header-btn" to="./add">
                        Добавить подписку <AddSquareIcon width={25} height={25} />
                    </Button>
                </div>

                <div className="subscription-landing__search">
                    <div className="subscription-landing__search-wrapper">
                        <Input
                            control={control} name='search' startIcon={<SearchIcon />}
                        />
                        <Button onClick={handleSubmit(handleSearch)}>Поиск</Button>
                    </div>
                </div>

                <div className="subscription-landing__list">
                    <SubscriptionTable data={filteredSubscriptions} />
                </div>
            </div>
        </div>
    );
};

export default SubscriptionLanding;