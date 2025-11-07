import React from 'react';
import { Client } from 'shared/services/types/referral.types';

const ClientItemGrid: React.FC<{ client: Client }> = ({ client }) => {
  console.log("client", client)
  const formatDate = (isoDate: string | null): string => {
    if (!isoDate) return '—';
    const date = new Date(isoDate);
    if (isNaN(date.getTime())) return 'Некорректная дата';
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = String(date.getFullYear()).slice(-2);
    return `${day}.${month}.${year}`;
  };

  // Защита от null/undefined в subscription
  const subscription = client.subscription || {
    is_demo: false,
    expired_at: null,
    tariff: '—',
    is_history: false,
  };

  const statusText = subscription.is_demo ? 'Демо' : 'Оплачен';

  const colorCard = (name: string) => {
    switch (name) {
      case 'Демо':
        return 'demo';
      case 'Оплачен':
        return 'pay';
      default:
        return '';
    }
  };

  return (
    <div className="clients__list-grid-item">
      {/* Метка статуса */}
      <div className={`status-badge ${colorCard(statusText)}`}>
        <span>
          {subscription.is_demo ? 'Демо' : 'Оплаченный период'}
        </span>
      </div>

      {/* Название компании */}
      <h2>{client.company_name || '—'}</h2>

      {/* Сетка с информацией */}
      <div className="info-flex">
        {/* Контактная информация */}
        <div className="contact-info">
          <p>
            <strong>Контактное лицо:</strong>{' '}
            {client.first_name || ''} {client.last_name || ''}
            {!client.first_name && !client.last_name && '—'}
          </p>
          <p>
            <strong>Телефон:</strong> {client.phone_number || '—'}
          </p>
          <p>
            <strong>Email:</strong> {client.email || '—'}
          </p>
        </div>

        <div className="info-row center">
          <div className="info-col">
            <p className="label">Дата регистрации:</p>
            {/* ⚠️ Здесь была ошибка: вы использовали expired_at дважды */}
            {/* Нужна реальная дата создания клиента — например, client.created_at */}
            {/* Пока используем placeholder, если нет нужного поля */}
            <p className="value">
              {subscription.is_history && subscription.expired_at
                ? formatDate(subscription.expired_at) // если исторический — используем expired_at как fallback (но лучше created_at!)
                : '-'}
            </p>
          </div>
          <div className="info-col">
            <p className="label">Общая прибыль с клиента:</p>
            <p className="value">{(client.profit ?? 0).toLocaleString()} ₽</p>
          </div>
        </div>

        <div className="info-row">
          <div className="info-col">
            <p className="label">Оплачено до:</p>
            <p className="value">{formatDate(subscription.expired_at)}</p>
          </div>
          <div className="info-col">
            <p className="label">Тариф:</p>
            <p className="value">{subscription.tariff || '—'}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientItemGrid;