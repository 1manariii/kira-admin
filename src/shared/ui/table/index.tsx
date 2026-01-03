
import { useState, useEffect } from 'react';
import {
    useReactTable,
    flexRender,
    getCoreRowModel,
    ColumnDef,
    RowSelectionState,
    getSortedRowModel,
    SortingState,
    ColumnFiltersState,
    getFilteredRowModel,
} from '@tanstack/react-table';
import { useMediaQuery } from 'shared/hooks/useMediaQuery';
import './style.scss';

// Типы для пропсов компонента
interface TableProps<T> {
    data: T[]; // Данные для таблицы
    columns: ColumnDef<T>[]; // Определения столбцов
    enableRowSelection?: boolean; // Включить/выключить выбор строк
    enableSorting?: boolean; // Включить/выключить сортировку
    enableFiltering?: boolean; // Включить/выключить фильтрацию
    onRowSelectionChange?: (selectedIds: string[]) => void; // Коллбэк при изменении выбора строк
    initialRowSelection?: RowSelectionState; // Начальный выбор строк
}

export const Table = <T extends Record<string, any>>({
    data,
    columns,
    enableRowSelection = false,
    enableSorting = false,
    enableFiltering = false,
    onRowSelectionChange,
    initialRowSelection = {},
}: TableProps<T>) => {
    const [rowSelection, setRowSelection] = useState<RowSelectionState>(initialRowSelection);
    const [sorting, setSorting] = useState<SortingState>([]);
    const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);

    // Вычисляем столбцы с чекбоксами, если включено
    const effectiveColumns = enableRowSelection
        ? [
            {
                id: 'select',
                header: ({ table }: any) => (
                    <input
                        type="checkbox"
                        className="table__select-all-checkbox"
                        checked={table.getIsAllRowsSelected()}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => table.toggleAllRowsSelected(e.target.checked)}
                    />
                ),
                cell: ({ row }: any) => (
                    <input
                        type="checkbox"
                        className="table__select-row-checkbox"
                        checked={row.getIsSelected()}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => row.toggleSelected(e.target.checked)}
                    />
                ),
            },
            ...columns,
        ] as ColumnDef<T>[]
        : columns;

    const table = useReactTable({
        data,
        columns: effectiveColumns,
        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: enableSorting ? getSortedRowModel() : undefined,
        getFilteredRowModel: enableFiltering ? getFilteredRowModel() : undefined,
        state: {
            rowSelection,
            sorting,
            columnFilters,
        },
        onRowSelectionChange: setRowSelection,
        enableRowSelection,
        onSortingChange: setSorting,
        onColumnFiltersChange: setColumnFilters,
    });

    // Вызываем внешний коллбэк при изменении выбора строк
    useEffect(() => {
        if (onRowSelectionChange) {
            onRowSelectionChange(Object.keys(rowSelection));
        }
    }, [rowSelection, onRowSelectionChange]);

    const rows = table.getRowModel().rows;
    const isMobile = useMediaQuery('(max-width: 768px)');

    if (isMobile) {
        return (
            <div className="table__mobile-wrapper">
                {rows.map(row => {
                    const item = row.original;
                    return (
                        <div key={row.id} className="table__mobile-card">
                            <div className="table__mobile-card-header">
                                <div>
                                    {/* Отображаем первые два значения из объекта как пример */}
                                    {Object.entries(item).slice(0, 2).map(([key, value]) => (
                                        <div key={key} className="table__mobile-card-info">
                                            <span className="table__mobile-card-label">{key}:</span> {String(value)}
                                        </div>
                                    ))}
                                </div>
                                <span className="table__mobile-card-id-badge">
                                    #{row.id}
                                </span>
                            </div>
                        </div>
                    );
                })}
            </div>
        );
    }

    return (
        <div className="table__desktop-wrapper">
            <table className="table__desktop-table">
                <thead className="table__desktop-thead">
                    {table.getHeaderGroups().map(headerGroup => (
                        <tr key={headerGroup.id} className="table__desktop-row">
                            {headerGroup.headers.map(header => (
                                <th
                                    key={header.id}
                                    className={`table__desktop-header-cell ${header.id === 'select' ? 'table__desktop-header-cell--checkbox' : ''
                                        }`}
                                    onClick={header.column.getToggleSortingHandler()} // Обработчик сортировки
                                    style={{ cursor: header.column.getCanSort() ? 'pointer' : 'default' }} // Стиль курсора
                                >
                                    {header.isPlaceholder
                                        ? null
                                        : flexRender(
                                            header.column.columnDef.header,
                                            header.getContext()
                                        )}
                                    {/* Индикатор сортировки */}
                                    {{
                                        asc: ' 🔼',
                                        desc: ' 🔽',
                                    }[header.column.getIsSorted() as string] ?? null}
                                </th>
                            ))}
                        </tr>
                    ))}
                </thead>
                <tbody className="table__desktop-tbody">
                    {rows.map(row => (
                        <tr key={row.id} className="table__desktop-row">
                            {row.getVisibleCells().map(cell => (
                                <td
                                    key={cell.id}
                                    className={`table__desktop-data-cell ${cell.column.id === 'select' ? 'table__desktop-data-cell--checkbox' : ''
                                        }`}
                                >
                                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};