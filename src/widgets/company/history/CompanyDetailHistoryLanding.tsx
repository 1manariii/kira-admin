import { useParams } from 'react-router'
import './CompanyDetailHistoryLanding.scss'
import { HistoryActionsTable } from './slices'
import { useEffect, useState } from 'react'
import { Action } from './slices/HistoryActionsTable/HistoryActionsTable'

interface ApiResponse {
    count: number;
    results: Action[];
    num_pages: number;
}

const CompanyDetailHistoryLanding = () => {
    const { id: userId } = useParams()

    const [actionsData, setActionsData] = useState<Action[]>([]);

    useEffect(() => {
        const mockApiResponse: ApiResponse = {
            "count": 19,
            "results": [
                {
                    "user": "123@123.com (A A)",
                    "time": "2025-10-01T07:41:00",
                    "action": "Изменено Тариф у подписка \"Подписка 123@123.com на Корпоративный\"."
                },
                {
                    "user": "123@123.com (A A)",
                    "time": "2025-10-01T07:42:00",
                    "action": "Изменено Тариф у подписка \"Подписка 123@123.com на Корпоративный поставщик\"."
                },
                {
                    "user": "123@123.com (A A)",
                    "time": "2025-10-01T07:42:00",
                    "action": "Изменено Демо? у подписка \"Подписка 123@123.com на Корпоративный поставщик\"."
                },
                {
                    "user": "123@123.com (A A)",
                    "time": "2025-10-01T07:46:00",
                    "action": "Изменено Тариф и Демо? у подписка \"Подписка 123@123.com на Индивидуальный\"."
                },
                {
                    "user": "123@123.com (A A)",
                    "time": "2025-10-01T07:46:00",
                    "action": "Изменено Тариф у подписка \"Подписка 123@123.com на Корпоративный поставщик\"."
                },
                {
                    "user": "123@123.com (A A)",
                    "time": "2025-11-11T11:35:00",
                    "action": "Изменено Верифицирована ли почта."
                },
                {
                    "user": "123@123.com (A A)",
                    "time": "2025-11-11T11:35:00",
                    "action": "Изменено Верифицирована ли почта."
                },
                {
                    "user": "123@123.com (A A)",
                    "time": "2025-11-11T11:35:00",
                    "action": "Ни одно поле не изменено."
                },
                {
                    "user": "123@123.com (A A)",
                    "time": "2025-11-11T11:36:00",
                    "action": "Изменено Верифицирована ли почта."
                },
                {
                    "user": "123@123.com (A A)",
                    "time": "2025-11-11T11:39:00",
                    "action": "Изменено Верифицирована ли почта."
                },
                {
                    "user": "123@123.com (A A)",
                    "time": "2025-11-11T11:43:00",
                    "action": "Изменено Верифицирована ли почта."
                },
                {
                    "user": "123@123.com (A A)",
                    "time": "2025-11-11T11:49:00",
                    "action": "Изменено Верифицирована ли почта."
                },
                {
                    "user": "123@123.com (A A)",
                    "time": "2025-11-12T16:08:00",
                    "action": "Изменено Имя и Верифицирована ли почта."
                },
                {
                    "user": "123@123.com (A A)",
                    "time": "2025-11-12T17:46:00",
                    "action": "Изменено Имя и Верифицирована ли почта."
                },
                {
                    "user": "123@123.com (A A)",
                    "time": "2025-11-12T18:24:00",
                    "action": "Изменено Верифицирована ли почта."
                },
                {
                    "user": "123@123.com (A A)",
                    "time": "2025-11-12T18:27:00",
                    "action": "Изменено Верифицирована ли почта."
                },
                {
                    "user": "123@123.com (A A)",
                    "time": "2025-11-12T18:36:00",
                    "action": "Изменено Верифицирована ли почта."
                },
                {
                    "user": "123@123.com (A A)",
                    "time": "2025-11-12T18:39:00",
                    "action": "Изменено Верифицирована ли почта."
                },
                {
                    "user": "123@123.com (A A)",
                    "time": "2025-11-12T18:44:00",
                    "action": "Изменено Верифицирована ли почта."
                }
            ],
            "num_pages": 1
        };

        setTimeout(() => {
            setActionsData(mockApiResponse.results);
        }, 500);
    }, []);
    return (
        <div className="company-detail-history__wrapper">
            <div className="company-detail-history__body">
                <span className="company-detail-history__header">
                    История изменений: компании с id: {userId}
                </span>
                <HistoryActionsTable data={actionsData} />
                <span className='company-detail-history__footer'>
                    Количество изменений: {actionsData.length}
                </span>
            </div>
        </div>
    )
}

export default CompanyDetailHistoryLanding;