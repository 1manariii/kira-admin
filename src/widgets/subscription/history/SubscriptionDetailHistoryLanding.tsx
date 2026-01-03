import { useParams } from 'react-router'
import './SubscriptionDetailHistoryLanding.scss'
import { HistoryActionsTable } from './slices'
import { useEffect, useState } from 'react'
import { Action } from './slices/HistoryActionsTable/HistoryActionsTable'

interface ApiResponse {
    count: number;
    results: Action[];
    num_pages: number;
}

const SubscriptionDetailHistoryLanding = () => {
    const { id: typeId } = useParams()

    const [actionsData, setActionsData] = useState<Action[]>([]);

    useEffect(() => {
        const mockApiResponse: ApiResponse = {
            "count": 19,
            "results": [
                {
                    "user": "admin@example.com",
                    "time": "2025-10-01T07:41:00",
                    "action": "Создан тип компании 'Дистрибьютор'"
                },
                {
                    "user": "admin@example.com",
                    "time": "2025-10-01T07:42:00",
                    "action": "Изменено название типа 'Дистрибьютор' на 'Крупный дистрибьютор'"
                },
                {
                    "user": "manager@company.com",
                    "time": "2025-10-01T07:42:00",
                    "action": "Изменена видимость типа 'Крупный дистрибьютор'"
                },
                {
                    "user": "support@help.com",
                    "time": "2025-10-01T07:46:00",
                    "action": "Изменён порядковый номер типа 'Крупный дистрибьютор'"
                },
                {
                    "user": "admin@example.com",
                    "time": "2025-10-01T07:46:00",
                    "action": "Удалён тип компании 'Крупный дистрибьютор'"
                },
                {
                    "user": "admin@example.com",
                    "time": "2025-11-11T11:35:00",
                    "action": "Создан тип компании 'Оптовый поставщик'"
                },
                {
                    "user": "admin@example.com",
                    "time": "2025-11-11T11:35:00",
                    "action": "Изменён ключ типа 'Оптовый поставщик'"
                },
                {
                    "user": "admin@example.com",
                    "time": "2025-11-11T11:35:00",
                    "action": "Ни одно поле не изменено."
                },
                {
                    "user": "manager@company.com",
                    "time": "2025-11-11T11:36:00",
                    "action": "Изменена видимость типа 'Оптовый поставщик'"
                },
                {
                    "user": "admin@example.com",
                    "time": "2025-11-11T11:39:00",
                    "action": "Изменено название и порядковый номер типа 'Оптовый поставщик'"
                }
            ],
            "num_pages": 1
        };

        setTimeout(() => {
            setActionsData(mockApiResponse.results);
        }, 500);
    }, []);
    return (
        <div className="subscription-detail-history__wrapper">
            <div className="subscription-detail-history__body">
                <span className="subscription-detail-history__header">
                    История изменений: подписки с id: {typeId}
                </span>
                <HistoryActionsTable data={actionsData} />
                <span className='subscription-detail-history__footer'>
                    Количество изменений: {actionsData.length}
                </span>
            </div>
        </div>
    )
}

export default SubscriptionDetailHistoryLanding;