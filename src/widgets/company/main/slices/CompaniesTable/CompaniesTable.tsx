import { Link } from 'react-router';
import { Table } from 'shared/ui';
import { ColumnDef } from '@tanstack/react-table';

interface Company {
  id: number;
  inn: string;
  name: string;
  created_at: string;
}

interface Props {
  data: Company[]; // Передаем данные извне
}

export const CompaniesTable: React.FC<Props> = ({ data }) => {
  const columns: ColumnDef<Company>[] = [
    {
      header: 'ID',
      accessorKey: 'id',
      cell: (info) => <span className="table__id-value">#{info.getValue<number>()}</span>,
    },
    {
      header: 'ИНН',
      accessorKey: 'inn', // Исправлено: теперь обращаемся к полю inn напрямую
      cell: (info) => <Link
        to={`/companies/${info.row.original.id}`}
        className="table__email-link"
      ><span className="table__inn-value">{info.getValue<string>()}</span></Link>,
    },
    {
      header: 'Название',
      accessorKey: 'name', // Исправлено: теперь обращаемся к полю name напрямую
      cell: (info) => info.getValue<string>(),
    },
    {
      header: 'Дата создания',
      accessorKey: 'created_at', // Исправлено: теперь обращаемся к полю created_at напрямую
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