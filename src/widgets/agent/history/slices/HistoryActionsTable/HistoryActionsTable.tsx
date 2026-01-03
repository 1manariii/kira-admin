import { Table } from 'shared/ui';
import { ColumnDef } from '@tanstack/react-table';

// Обновляем определение типа User
export interface Action {
  time: string;
  user: string;
  action: string; 
}

interface Props {
  data: Action[]; // Передаем данные извне
}

export const HistoryActionsTable: React.FC<Props> = ({ data }) => {
  const columns: ColumnDef<Action>[] = [
    {
      header: 'Дата и время',
      accessorKey: 'time',
      cell: (info) => info.getValue<string>(),
    },
    {
      header: 'Пользователь',
      accessorKey: 'user',
      cell: (info) => info.getValue<string>(),
    },
    {
      header: 'Действие',
      accessorKey: 'action',
      cell: (info) => info.getValue<string>(),
    }
  ];

  return (
    <Table
      data={data}
      columns={columns}
      enableRowSelection={true}
    />
  );
};