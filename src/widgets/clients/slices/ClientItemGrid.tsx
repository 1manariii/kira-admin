// ClientItem.tsx
import React from 'react';

// Определяем интерфейс для пропсов компонента
interface ClientItemGridProps {
    companyName: string;
    paidUntil: string;
    tariff: string;
    registrationDate: string;
    status: string;
    contactPerson: string;
    phone: string;
    email: string;
}

// Компонент принимает пропсы согласно интерфейсу
const ClientItemGrid: React.FC<ClientItemGridProps> = ({
    companyName,
    paidUntil,
    tariff,
    registrationDate,
    status,
    contactPerson,
    phone,
    email,
}) => {
    return (
        // Основной контейнер элемента списка
        <div className='clients__list-grid-item'>

            {/* Метка статуса */}
            <div className='status-badge'>
                <span>Оплаченный период</span>
            </div>

            {/* Название компании */}
            <h2>{companyName}</h2>

            {/* Сетка с информацией */}
            <div className='info-flex'>
                {/* Первая пара строк: Оплачено до + Тариф */}
                <div className='info-row'>
                    <div className='info-col'>
                        <p className='label'>Оплачено до:</p>
                        <p className='value'>{paidUntil}</p>
                    </div>
                    <div className='info-col'>
                        <p className='label'>Тариф:</p>
                        <p className='value'>{tariff}</p>
                    </div>
                </div>

                {/* Вторая пара строк: Дата регистрации + Статус */}
                <div className='info-row'>
                    <div className='info-col'>
                        <p className='label'>Дата регистрации:</p>
                        <p className='value'>{registrationDate}</p>
                    </div>
                    <div className='info-col '>
                        <p className='label'>Общая прибыль с клиента:</p>
                        <p className='value'>{status}</p>
                    </div>
                </div>
            </div>

            {/* Контактная информация */}
            <div className='contact-info'>
                <p>
                    <strong>Контактное лицо:</strong> {contactPerson}
                </p>
                <p>
                    <strong>Телефон:</strong> {phone}
                </p>
                <p>
                    <strong>Email:</strong> {email}
                </p>
            </div>
        </div>
    );
};

export default ClientItemGrid;