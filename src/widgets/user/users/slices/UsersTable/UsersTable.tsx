import { Link } from 'react-router';
import { Table } from 'shared/ui';
import { ColumnDef } from '@tanstack/react-table';

interface Company {
  id: number;
  inn: string;
  name: string;
  created_at: string;
}

export interface User {
  id: number;
  email: string;
  sub_start_at: string | null;
  sub_end_at: string | null;
  company: Company | null;
}

interface Props {
  data: User[]; // Передаем данные извне
}

export const UsersTable: React.FC<Props> = ({ data }) => {
  const columns: ColumnDef<User>[] = [
    {
      header: 'ID',
      accessorKey: 'id',
      cell: (info) => <span className="table__id-value">#{info.getValue<number>()}</span>,
    },
    {
      header: 'Email',
      accessorKey: 'email',
      cell: (info) => (
        <Link
          to={`/users/${info.row.original.id}`} 
          className="table__email-link"
        >
          {info.getValue<string>()}
        </Link>
      ),
    },
    {
      header: 'Компания',
      accessorKey: 'company.name',
      cell: (info) => info.getValue<string>() || 'Нет',
    },
    {
      header: 'ИНН',
      accessorKey: 'company.inn',
      cell: (info) => <span className="table__inn-value">{info.getValue<string>() || 'Нет'}</span>,
    },
    {
      header: 'Подписка',
      accessorFn: (row) =>
        `${row.sub_start_at ? new Date(row.sub_start_at).toLocaleDateString() : 'N/A'} – ${row.sub_end_at ? new Date(
          row.sub_end_at
        ).toLocaleDateString() : 'N/A'}`,
      cell: (info) => info.getValue<string>(),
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