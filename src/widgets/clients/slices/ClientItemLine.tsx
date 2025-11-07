import React from 'react';
import { Client } from 'shared/services/types/referral.types';

const ClientItemLine: React.FC<{ client: Client; id: number }> = ({ client, id }) => {
  // Безопасное форматирование даты
  const formatDate = (isoDate: string | null | undefined): string => {
    if (!isoDate) return '—';
    const date = new Date(isoDate);
    if (isNaN(date.getTime())) return '—';
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = String(date.getFullYear()).slice(-2);
    return `${day}.${month}.${year}`;
  };

  // 🔑 Защита от null subscription
  const subscription = client.subscription || {
    is_demo: false,
    expired_at: null,
    tariff: '—',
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

  // Отладка (можно удалить после проверки)
  // console.log({ id, client, subscription, statusText });

  return (
    <div className={`clients__list-line-item`}>
      {/* ID клиента */}
      <div className={`clients__list-line-item__id ${colorCard(statusText)}`}>
        {id}
      </div>

      {/* Название компании / ФИО */}
      <div className="clients__list-line-item__name">
        {client.company_name?.trim()
          ? client.company_name
          : `${client.first_name || ''} ${client.last_name || ''}`.trim() || '—'}
      </div>

      {/* Дата регистрации — лучше использовать client.created_at, если есть */}
      <div className="clients__list-line-item__datereg">
        {subscription.is_history && subscription.expired_at
          ? formatDate(subscription.expired_at) // если исторический — используем expired_at как fallback (но лучше created_at!)
          : '-'}
      </div>

      {/* Дата окончания подписки */}
      <div className="clients__list-line-item__datebuy">
        {formatDate(subscription.expired_at)}
      </div>

      {/* Статус */}
      <div className="clients__list-line-item__status">
        {statusText}
      </div>

      {/* Тариф */}
      <div className="clients__list-line-item__tariff">
        {subscription.tariff}
      </div>

      {/* Действия */}
      <div className="clients__list-line-item__actions">
        {/* Например, можно добавить иконку просмотра */}
        {/* <button className="icon-btn"><EyeIcon /></button> */}
      </div>
    </div>
  );
};

export default ClientItemLine;