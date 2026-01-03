import { Link } from 'react-router';
import { Table } from 'shared/ui';
import { ColumnDef } from '@tanstack/react-table';

interface TypeCompany {
  id: number;
  name: string;
  key: string;
  order_number: number;
  is_visible: boolean;
}

interface Props {
  data: TypeCompany[]; // Передаем данные извне
}

export const TypesCompanyTable: React.FC<Props> = ({ data }) => {
  const columns: ColumnDef<TypeCompany>[] = [
    {
      header: 'ID',
      accessorKey: 'id',
      cell: (info) => <span className="table__id-value">#{info.getValue<number>()}</span>,
    },
    {
      header: 'Название',
      accessorKey: 'name',
      cell: (info) => <Link
          to={`/types-company/${info.row.original.id}`} 
          className="table__email-link"
        >
          {info.getValue<string>()}
        </Link>,
    },
    {
      header: 'Ключ',
      accessorKey: 'key',
      cell: (info) => <span className="table__inn-value">{info.getValue<string>()}</span>,
    },
    {
      header: 'Порядковый номер',
      accessorKey: 'order_number',
      cell: (info) => info.getValue<number>(),
    },
    {
      header: 'Видимость',
      accessorKey: 'is_visible',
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