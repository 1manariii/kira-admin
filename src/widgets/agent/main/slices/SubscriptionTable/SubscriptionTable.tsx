import { Link } from 'react-router';
import { Table } from 'shared/ui';
import { ColumnDef } from '@tanstack/react-table';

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

interface Props {
  data: UserSubscription[];
}

export const SubscriptionTable: React.FC<Props> = ({ data }) => {
  const columns: ColumnDef<UserSubscription>[] = [
    {
      header: 'ID',
      accessorKey: 'id',
      cell: (info) => <span className="table__id-value">#{info.getValue<number>()}</span>,
    },
    {
      header: 'Email',
      accessorKey: 'user.email',
      cell: (info) => (
        <Link to={`/subscription/${info.row.original.user.id}`} className="table__email-link">
          {info.getValue<string>()}
        </Link>
      ),
    },
    {
      header: 'Тариф',
      accessorKey: 'tariff.name',
      cell: (info) => <span>{info.getValue<string>()}</span>,
    },
    {
      header: 'Дата покупки',
      accessorKey: 'bought',
      cell: (info) => new Date(info.getValue<string>()).toLocaleDateString(),
    },
    {
      header: 'Истекает',
      accessorKey: 'expired_in',
      cell: (info) => new Date(info.getValue<string>()).toLocaleDateString(),
    },
    {
      header: 'Демо',
      accessorKey: 'is_demo',
      cell: (info) => info.getValue<boolean>() ? 'Да' : 'Нет',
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