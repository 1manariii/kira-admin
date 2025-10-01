import * as React from 'react';
import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    TableSortLabel,
    Box,
    Typography,
    IconButton,
    Tooltip,
} from '@mui/material';
import { visuallyHidden } from '@mui/utils';
import styles from './style.module.scss';
import { useReferralAccrualHistory } from 'features/referral-stats/api';

interface Transaction {
    date: string;
    company: string;
    amount: number;
    bonus: number;
}

interface EnhancedTableProps {
    onRequestSort: (property: keyof Transaction) => void;
    order: 'asc' | 'desc';
    orderBy: string;
}

const EnhancedTableHead = (props: EnhancedTableProps) => {
    const { order, orderBy, onRequestSort } = props;
    const createSortHandler = (property: keyof Transaction) => () => {
        onRequestSort(property);
    };

    return (
        <TableHead>
            <TableRow>
                <TableCell
                    className={styles.th}
                    sortDirection={orderBy === 'date' ? order : false}
                >
                    <TableSortLabel
                        active={orderBy === 'date'}
                        direction={orderBy === 'date' ? order : 'asc'}
                        onClick={createSortHandler('date')}
                        className={styles.sortable}
                    >
                        Дата
                        {orderBy === 'date' ? (
                            <Box component="span" sx={visuallyHidden}>
                                {order === 'desc' ? 'sorted descending' : 'sorted ascending'}
                            </Box>
                        ) : null}
                    </TableSortLabel>
                </TableCell>
                <TableCell
                    className={styles.th}
                    sortDirection={orderBy === 'company' ? order : false}
                >
                    <TableSortLabel
                        active={orderBy === 'company'}
                        direction={orderBy === 'company' ? order : 'asc'}
                        onClick={createSortHandler('company')}
                        className={styles.sortable}
                    >
                        Компания
                        {orderBy === 'company' ? (
                            <Box component="span" sx={visuallyHidden}>
                                {order === 'desc' ? 'sorted descending' : 'sorted ascending'}
                            </Box>
                        ) : null}
                    </TableSortLabel>
                </TableCell>
                <TableCell
                    className={styles.th}
                    sortDirection={orderBy === 'amount' ? order : false}
                >
                    <TableSortLabel
                        active={orderBy === 'amount'}
                        direction={orderBy === 'amount' ? order : 'asc'}
                        onClick={createSortHandler('amount')}
                        className={styles.sortable}
                    >
                        Сумма, ₽
                        {orderBy === 'amount' ? (
                            <Box component="span" sx={visuallyHidden}>
                                {order === 'desc' ? 'sorted descending' : 'sorted ascending'}
                            </Box>
                        ) : null}
                    </TableSortLabel>
                </TableCell>
                <TableCell
                    className={styles.th}
                    sortDirection={orderBy === 'bonus' ? order : false}
                >
                    <TableSortLabel
                        active={orderBy === 'bonus'}
                        direction={orderBy === 'bonus' ? order : 'asc'}
                        onClick={createSortHandler('bonus')}
                        className={styles.sortable}
                    >
                        Ваш бонус, ₽
                        {orderBy === 'bonus' ? (
                            <Box component="span" sx={visuallyHidden}>
                                {order === 'desc' ? 'sorted descending' : 'sorted ascending'}
                            </Box>
                        ) : null}
                    </TableSortLabel>
                </TableCell>
            </TableRow>
        </TableHead>
    );
};

const TransactionHistory = () => {
    // 🟩 Запрашиваем историю начислений для сервиса KIRA
    const { data: accrualHistoryData, isLoading } = useReferralAccrualHistory('KIRA', 1, 10);
    // Функция для преобразования ISO-даты в формат DD.MM.YY
    const formatIsoDate = (isoDate: string): string => {
        const date = new Date(isoDate);
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = String(date.getFullYear()).slice(-2);
        return `${day}.${month}.${year}`;
    };

    // Преобразуем данные из API в формат таблицы
    const transactions: Transaction[] = React.useMemo(() => {
        if (!accrualHistoryData || !accrualHistoryData.results || accrualHistoryData.results.length === 0) {
            return [];
        }

        return accrualHistoryData.results.map(item => {
            // Приводим строковые значения к числам
            const amount = parseFloat(item.order_amount) || 0;
            const bonus = parseFloat(item.referrer_fee) || 0;
            const isCorporate = !!item.company_name;
            const companyName = isCorporate
                ? item.company_name
                : `${item.last_name || ''} ${item.first_name ? item.first_name[0] + '.' : ''}`;

            return {
                date: formatIsoDate(item.created_at),
                company: companyName,
                amount: amount,
                bonus: bonus,
            };
        });
    }, [accrualHistoryData]);

    // Состояние для сортировки
    const [order, setOrder] = React.useState<'asc' | 'desc'>('desc'); // По умолчанию — по дате (новые сверху)
    const [orderBy, setOrderBy] = React.useState<keyof Transaction>('date');

    // Функция для сортировки
    const handleRequestSort = (property: keyof Transaction) => {
        const isAsc = orderBy === property && order === 'asc';
        setOrder(isAsc ? 'desc' : 'asc');
        setOrderBy(property);
    };

    // Сортировка данных
    const sortedTransactions = React.useMemo(() => {
        const stabilizedThis = transactions.map((el, index) => [el, index] as [Transaction, number]);
        stabilizedThis.sort((a, b) => {
            const orderModifier = order === 'desc' ? -1 : 1;

            if (orderBy === 'date') {
                const dateA = new Date(a[0].date.split('.').reverse().join('-'));
                const dateB = new Date(b[0].date.split('.').reverse().join('-'));
                return (dateA.getTime() - dateB.getTime()) * orderModifier;
            }

            if (a[0][orderBy] < b[0][orderBy]) {
                return -1 * orderModifier;
            }
            if (a[0][orderBy] > b[0][orderBy]) {
                return 1 * orderModifier;
            }
            return 0;
        });
        return stabilizedThis.map((el) => el[0]);
    }, [transactions, order, orderBy]);

    if (isLoading) {
        return (
            <div className={styles.container}>
                <div className={styles.header}>
                    <Typography className={styles.title} variant="h6">
                        История поступлений
                    </Typography>
                    <Tooltip title="Информация">
                        <IconButton size="small">
                            <svg
                                className={styles.infoIcon}
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                            >
                                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
                            </svg>
                        </IconButton>
                    </Tooltip>
                </div>
                <TableContainer className={styles.tableContainer}>
                    <Table className={styles.table} aria-labelledby="tableTitle">
                        <EnhancedTableHead
                            order={order}
                            orderBy={orderBy}
                            onRequestSort={handleRequestSort}
                        />
                        <TableBody>
                            <TableRow className={styles.trgap}></TableRow>
                            <TableRow>
                                <TableCell colSpan={4} style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
                                    Загрузка данных...
                                </TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
        );
    }

    if (transactions.length === 0) {
        return (
            <div className={styles.container}>
                <div className={styles.header}>
                    <Typography className={styles.title} variant="h6">
                        История поступлений
                    </Typography>
                    <Tooltip title="Информация">
                        <IconButton size="small">
                            <svg
                                className={styles.infoIcon}
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                            >
                                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
                            </svg>
                        </IconButton>
                    </Tooltip>
                </div>
                <TableContainer className={styles.tableContainer}>
                    <Table className={styles.table} aria-labelledby="tableTitle">
                        <EnhancedTableHead
                            order={order}
                            orderBy={orderBy}
                            onRequestSort={handleRequestSort}
                        />
                        <TableBody>
                            <TableRow className={styles.trgap}></TableRow>
                            <TableRow>
                                <TableCell colSpan={4} style={{ textAlign: 'center', padding: '40px', color: '#888' }}>
                                    Поступлений пока нет
                                </TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
        );
    }

    return (
        <div className={styles.container}>
            {/* Заголовок */}
            <div className={styles.header}>
                <Typography className={styles.title} variant="h6">
                    История поступлений
                </Typography>
                <Tooltip title="Информация">
                    <IconButton size="small">
                        <svg
                            className={styles.infoIcon}
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                        >
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
                        </svg>
                    </IconButton>
                </Tooltip>
            </div>

            {/* Таблица */}
            <TableContainer className={styles.tableContainer}>
                <Table className={styles.table} aria-labelledby="tableTitle">
                    <EnhancedTableHead
                        order={order}
                        orderBy={orderBy}
                        onRequestSort={handleRequestSort}
                    />
                    <TableBody>
                        <TableRow className={styles.trgap}></TableRow>
                        {sortedTransactions.map((transaction, index) => (
                            <React.Fragment key={index}>
                                <TableRow className={styles.trgap}></TableRow>
                                <TableRow
                                    key={index}
                                    className={styles.tr}
                                    hover
                                >
                                    <TableCell className={styles.td}>
                                        {transaction.date}
                                    </TableCell>
                                    <TableCell className={styles.td}>
                                        {transaction.company}
                                    </TableCell>
                                    <TableCell className={styles.td}>
                                        <span className={transaction.amount > 0 ? styles.positiveAmount : styles.negativeAmount}>
                                            {transaction.amount.toLocaleString('ru-RU')}
                                        </span>
                                    </TableCell>
                                    <TableCell className={styles.td}>
                                        <span className={transaction.bonus > 0 ? styles.positiveAmount : styles.negativeAmount}>
                                            {transaction.bonus.toLocaleString('ru-RU')}
                                        </span>
                                    </TableCell>
                                </TableRow>
                            </React.Fragment>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </div>
    );
};

export default TransactionHistory;