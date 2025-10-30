import React from 'react';
import { Client } from 'shared/services/types/referral.types';

// Компонент принимает один пропс — объект Client
const ClientItemGrid: React.FC<{ client: Client }> = ({ client }) => {
  // Функция для форматирования даты из ISO в DD.MM.YY
  const formatDate = (isoDate: string): string => {
    const date = new Date(isoDate);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = String(date.getFullYear()).slice(-2);
    return `${day}.${month}.${year}`;
  };
  
  const statusText = client.subscription.is_demo ? 'Демо' : 'Оплачен';

  const colorCard = (name: string) => {
    switch (name) {
      case 'Демо':
        return 'demo'
      case 'Оплачен':
        return 'pay'
      default:
        return ''
    }
  }


  return (
    <div className="clients__list-grid-item">
      {/* Метка статуса */}
      <div className={`status-badge  ${colorCard(statusText)}`}>
        <span>{client.subscription.is_demo ? 'Демо' : 'Оплаченный период'}</span>
      </div>

      {/* Название компании */}
      <h2>{client.company_name}</h2>

      {/* Сетка с информацией */}
      <div className="info-flex">
        {/* Первая пара строк: Оплачено до + Тариф */}
        <div className="info-row">
          <div className="info-col">
            <p className="label">Оплачено до:</p>
            <p className="value">{formatDate(client.subscription.expired_at)}</p>
          </div>
          <div className="info-col">
            <p className="label">Тариф:</p>
            <p className="value">{client.subscription.tariff}</p>
          </div>
        </div>

        {/* Вторая пара строк: Дата регистрации + Прибыль */}
        <div className="info-row">
          <div className="info-col">
            <p className="label">Дата регистрации:</p>
            <p className="value">{formatDate(client.subscription.is_history ? client.subscription.expired_at : client.subscription.expired_at)}</p>
            {/* Если у вас нет даты регистрации — можно использовать created_at, если он будет добавлен в API */}
            {/* Пока используем expired_at как fallback */}
          </div>
          <div className="info-col">
            <p className="label">Общая прибыль с клиента:</p>
            <p className="value">{client.profit || 0} ₽</p>
          </div>
        </div>
      </div>

      {/* Контактная информация */}
      <div className="contact-info">
        <p>
          <strong>Контактное лицо:</strong> {client.first_name} {client.last_name}
        </p>
        <p>
          <strong>Телефон:</strong> {client.phone_number}
        </p>
        <p>
          <strong>Email:</strong> {client.email}
        </p>
      </div>
    </div>
  );
};

export default ClientItemGrid;