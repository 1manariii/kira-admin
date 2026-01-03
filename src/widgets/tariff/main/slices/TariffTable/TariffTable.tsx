import { Link } from 'react-router';
import { Table } from 'shared/ui';
import { ColumnDef } from '@tanstack/react-table';

// 🔹 Тип для тарифа — не путать с подпиской!
export interface Tariff {
  id: number;
  name: string;
  price: string; // или number — если парсишь
  ordinal_number: number;
  sale: number;
  key_name: string;
}

interface Props {
  data: Tariff[];
}

export const TariffTable: React.FC<Props> = ({ data }) => {
  const columns: ColumnDef<Tariff>[] = [
    {
      header: 'ID',
      accessorKey: 'id',
      cell: (info) => <span className="table__id-value">#{info.getValue<number>()}</span>,
    },
    {
      header: 'Название',
      accessorKey: 'name',
      cell: (info) => (
        <Link
          to={`/tariffs/${info.row.original.id}`}
          className="table__name-link"
        >
          {info.getValue<string>()}
        </Link>
      ),
    },
    {
      header: 'Ключ',
      accessorKey: 'key_name',
      cell: (info) => <code>{info.getValue<string>()}</code>,
    },
    {
      header: 'Цена, ₽',
      accessorKey: 'price',
      cell: (info) => {
        const price = info.getValue<string>();
        const num = parseFloat(price);
        return !isNaN(num) ? num.toLocaleString('ru-RU', { minimumFractionDigits: 2 }) : '—';
      },
    },
    {
      header: 'Скидка, %',
      accessorKey: 'sale',
      cell: (info) => `${info.getValue<number>()}%`,
    },
    {
      header: 'Порядок',
      accessorKey: 'ordinal_number',
      cell: (info) => info.getValue<number>(),
    },
  ];

  return (
    <Table
      data={data}
      columns={columns}
      enableRowSelection={true}
    />
  );
};