import React from 'react';
import { Client } from 'shared/services/types/referral.types';

// 👇 Теперь принимаем один пропс — объект Client
const ClientItemLine: React.FC<{ client: Client, id: number }> = ({ client, id }) => {
  // Форматируем дату из ISO в DD.MM.YY
  const formatDate = (isoDate: string): string => {
    const date = new Date(isoDate);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = String(date.getFullYear()).slice(-2);
    return `${day}.${month}.${year}`;
  };

  // Определяем статус: демо или оплаченный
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

  console.log(statusText, colorCard(statusText))

  return (
    <div className={`clients__list-line-item`}>
      {/* ID клиента */}
      <div className={`clients__list-line-item__id ${colorCard(statusText)}`}>
        {id}
      </div>

      {/* Название компании / имя */}
      <div className="clients__list-line-item__name">
        {client.company_name || `${client.first_name} ${client.last_name}`}
      </div>

      {/* Дата регистрации (можно использовать created_at, если будет в API) */}
      {/* Пока используем дату начала подписки как fallback */}
      <div className="clients__list-line-item__datereg">
        {formatDate(client.subscription.expired_at)}
      </div>

      {/* Дата окончания подписки */}
      <div className="clients__list-line-item__datebuy">
        {formatDate(client.subscription.expired_at)}
      </div>

      {/* Статус (Демо / Оплачен) */}
      <div className="clients__list-line-item__status">
        {statusText}
      </div>

      {/* Тариф */}
      <div className="clients__list-line-item__tariff">
        {client.subscription.tariff}
      </div>

      {/* Действия (например, кнопка "Подробнее" или "Редактировать") */}
      <div className="clients__list-line-item__actions">
        {/* Здесь можно добавить иконку или кнопку, например: */}
      </div>
    </div>
  );
};

export default ClientItemLine;