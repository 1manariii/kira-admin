import SettingTableIcon from "assets/SettingTableIcon";
import { FC, useEffect, useMemo, useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { Button } from "shared/ui/form/button";
import { Input } from "shared/ui/form/input";

import {
    MenuItem,
    FormControlLabel,
    Switch,
    styled,
    SwitchProps,
} from '@mui/material';
import SearchIcon from "assets/SearchIcon";
import { CloseIconJSX } from "shared/assets/svg/common";

const IOSSwitch = styled((props: SwitchProps) => (
    <Switch focusVisibleClassName=".Mui-focusVisible" disableRipple {...props} />
))(({ theme }) => ({
    width: 42,
    height: 26,
    padding: 0,
    '& .MuiSwitch-switchBase': {
        padding: 0,
        margin: 2,
        transitionDuration: '300ms',
        '&.Mui-checked': {
            transform: 'translateX(16px)',
            color: '#fff',
            '& + .MuiSwitch-track': {
                backgroundColor: '#65C466',
                opacity: 1,
                border: 0,
                ...theme.applyStyles('dark', {
                    backgroundColor: '#2ECA45',
                }),
            },
            '&.Mui-disabled + .MuiSwitch-track': {
                opacity: 0.5,
            },
        },
        '&.Mui-focusVisible .MuiSwitch-thumb': {
            color: '#33cf4d',
            border: '6px solid #fff',
        },
        '&.Mui-disabled .MuiSwitch-thumb': {
            color: theme.palette.grey[100],
            ...theme.applyStyles('dark', {
                color: theme.palette.grey[600],
            }),
        },
        '&.Mui-disabled + .MuiSwitch-track': {
            opacity: 0.7,
            ...theme.applyStyles('dark', {
                opacity: 0.3,
            }),
        },
    },
    '& .MuiSwitch-thumb': {
        boxSizing: 'border-box',
        width: 22,
        height: 22,
    },
    '& .MuiSwitch-track': {
        borderRadius: 26 / 2,
        backgroundColor: '#E9E9EA',
        opacity: 1,
        transition: theme.transitions.create(['background-color'], {
            duration: 500,
        }),
        ...theme.applyStyles('dark', {
            backgroundColor: '#39393D',
        }),
    },
}));

interface IProps {
    toggleViewListLine: (isLine?: boolean) => void;
    viewToggle: 'line' | 'grid';
    filters: {
        type: string[];
    };
    setFilters: React.Dispatch<React.SetStateAction<{
        type: string[];
    }>>;
    onSearchChange: (value: string) => void; // ← ДОБАВЬТЕ ЭТУ СТРОКУ
}

interface FormValues {
    search: string;
}

const FilterClients: FC<IProps> = ({ viewToggle, toggleViewListLine, filters, setFilters, onSearchChange }) => {
    const { control, setValue } = useForm<FormValues>({
        defaultValues: {
            search: '',
        },
    });
    const [search, setSearch] = useState('');
    const [isSearchMode, setIsSearchMode] = useState(false);
    const formSearchValue = useWatch({
        control,
        name: 'search',
    });

    useEffect(() => {
        const handler = setTimeout(() => {
            setSearch(formSearchValue);
            onSearchChange(formSearchValue); // ← ПЕРЕДАЁМ ЗНАЧЕНИЕ НАВЕРХ
        }, 300);
        return () => clearTimeout(handler);
    }, [formSearchValue, onSearchChange]);

    const handleSearchIconClick = () => {
        setIsSearchMode(prevState => !prevState);
    };

    const handleBlur = () => {
        if (!search.trim()) {
            setIsSearchMode(false);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            // Можно отправить поиск или просто закрыть
            setIsSearchMode(false);
        } else if (e.key === 'Escape') {
            setValue('search', '');
            setIsSearchMode(false);
        }
    };

    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);

    const handleOpen = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const handleTypeToggle = (typeValue: string) => {
        setFilters(prev => {
            const isCurrentlySelected = prev.type.includes(typeValue);
            const newType = isCurrentlySelected
                ? prev.type.filter(t => t !== typeValue)
                : [...prev.type, typeValue];

            return { ...prev, type: newType };
        });
    };

    // Следим за значением поля в форме
    const getStatusLabel = (key: string) => {
        const labels: Record<string, string> = {
            PAID: 'Оплаченный период',
            PAID_ENDS: 'Оплаченный период завершается',
            PAID_IS_OVER: 'Оплаченный период завершен',
            DEMO: 'Пробный период',
            DEMO_ENDS: 'Пробный период завершается',
            DEMO_IS_OVER: 'Пробный период завершен'
        };
        return labels[key] || key;
    };
    const dropdownRefClient = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (open && dropdownRefClient.current && !dropdownRefClient.current.contains(event.target as Node)) {
                handleClose(); // или setIsLinkOpen(false), в зависимости от реализации
            }
        };

        document.addEventListener('click', handleClickOutside);
        return () => {
            document.removeEventListener('click', handleClickOutside);
        };
    }, [open]);
    const searchIcon = useMemo(() => <SearchIcon />, []);
    return (
        <div className="filter-clients__wrapper">
            <div className={viewToggle === 'line' ? 'filter-clients__grid container' : 'filter-clients__body container'}>
                {viewToggle === 'line' ? (
                    <>
                        <div className="filter-clients__grid-item">
                            <span>№</span>
                        </div>
                        <div className="filter-clients__grid-item search">
                            <div className={`search-container ${isSearchMode ? 'active' : ''}`}>
                                {/* Placeholder: "Компания" */}
                                <div className="search-placeholder">
                                    <span>Компания</span>
                                </div>

                                {/* Input field */}
                                <div className="search-input-wrapper">
                                    <Input
                                        control={control}
                                        name="search"
                                        placeholder="Поиск по компании..."
                                        autoFocus
                                        startIcon={searchIcon}
                                        onBlur={handleBlur}
                                        onKeyDown={handleKeyDown}
                                    />
                                </div>
                            </div>
                            <div>

                                <Button onClick={(event) => {
                                    if (open) {
                                        handleClose()
                                    } else {
                                        handleOpen(event)
                                    }
                                }}><SettingTableIcon /></Button>
                                {open && (
                                    <div
                                        ref={dropdownRefClient}
                                        className="referal-nav-bar-link__wrapper"
                                    >
                                        <div className="referal-nav-bar-link__body">
                                            <div>
                                                {[
                                                    'PAID',
                                                    'PAID_ENDS',
                                                    'PAID_IS_OVER',
                                                    'DEMO',
                                                    'DEMO_ENDS',
                                                    'DEMO_IS_OVER'
                                                ].map((typeValue) => (
                                                    <MenuItem key={typeValue} sx={{ pl: 1 }}>
                                                        <FormControlLabel
                                                            control={
                                                                <IOSSwitch
                                                                    checked={filters.type.includes(typeValue)}
                                                                    onChange={() => handleTypeToggle(typeValue)}
                                                                    size="small"
                                                                    sx={{ mr: '10px' }}
                                                                />
                                                            }
                                                            label={getStatusLabel(typeValue)}
                                                            sx={{ width: '100%', margin: 0 }}
                                                        />
                                                    </MenuItem>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                            <Button onClick={handleSearchIconClick}>
                                {isSearchMode ? (
                                    <CloseIconJSX />
                                ) : (
                                    <SearchIcon />
                                )}</Button>

                            {/* Menu остается на месте */}
                            {/* <Menu
                                anchorEl={anchorEl}
                                open={open}
                                onClose={handleClose}
                                PaperProps={{
                                    elevation: 3,
                                    sx: {
                                        mt: 1,
                                        minWidth: 250,
                                        p: 1,
                                        borderRadius: '8px'
                                    },
                                }}
                                transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                                anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                            >
                                <ClickAwayListener onClickAway={handleClose}>
                                    <div>
                                        {Object.entries(filters).map(([key, value]) => (
                                            <MenuItem key={key} sx={{ pl: 1 }}>
                                                <FormControlLabel
                                                    control={
                                                        <IOSSwitch
                                                            checked={value}
                                                            onChange={() => handleToggle(key as keyof typeof filters)}
                                                            size="small"
                                                            sx={{
                                                                mr: '10px',
                                                            }}
                                                        />
                                                    }
                                                    label={getStatusLabel(key)}
                                                    sx={{ width: '100%', margin: 0 }}
                                                />
                                            </MenuItem>
                                        ))}
                                    </div>
                                </ClickAwayListener>
                            </Menu> */}
                        </div>
                        <div className="filter-clients__grid-item">
                            <span>
                                Дата <br />
                                регистрации
                            </span>
                        </div>
                        <div className="filter-clients__grid-item">
                            <span>Оплачено до</span>
                        </div>
                        <div className="filter-clients__grid-item">
                            <span>Статус оплаты</span>
                        </div>
                        <div className="filter-clients__grid-item">
                            <span>Тариф</span>
                        </div>
                    </>
                ) : (
                    <Input
                        control={control}
                        name="search"
                        startIcon={searchIcon}
                        placeholder="Поиск..."
                    />
                )}
                <div className="filter-clients__grid-item">
                    <div className={`view-toggle ${viewToggle}`}>
                        <button
                            type='button'
                            className={viewToggle === "grid" ? 'active' : ''}
                            onClick={() => {
                                toggleViewListLine()
                                setIsSearchMode(false)
                                setValue('search', '')
                                onSearchChange('');
                            }}
                        >
                            <svg width='23' height='23' viewBox='0 0 23 23' fill='none' xmlns='http://www.w3.org/2000/svg'>
                                <g opacity='0.4'>
                                    <path d='M1.91602 6.22949C1.91602 4.19656 1.91602 3.18009 2.54757 2.54854C3.17912 1.91699 4.19558 1.91699 6.22852 1.91699C8.26145 1.91699 9.27791 1.91699 9.90946 2.54854C10.541 3.18009 10.541 4.19656 10.541 6.22949C10.541 8.26242 10.541 9.27889 9.90946 9.91044C9.27791 10.542 8.26145 10.542 6.22852 10.542C4.19558 10.542 3.17912 10.542 2.54757 9.91044C1.91602 9.27889 1.91602 8.26242 1.91602 6.22949Z' fill='#1E2321' />
                                    <path d='M12.459 16.7705C12.459 14.7376 12.459 13.7211 13.0905 13.0896C13.7221 12.458 14.7386 12.458 16.7715 12.458C18.8044 12.458 19.8209 12.458 20.4524 13.0896C21.084 13.7211 21.084 14.7376 21.084 16.7705C21.084 18.8034 21.084 19.8199 20.4524 20.4515C19.8209 21.083 18.8044 21.083 16.7715 21.083C14.7386 21.083 13.7221 21.083 13.0905 20.4515C12.459 19.8199 12.459 18.8034 12.459 16.7705Z' fill='#1E2321' />
                                    <path d='M1.91602 16.7705C1.91602 14.7376 1.91602 13.7211 2.54757 13.0896C3.17912 12.458 4.19558 12.458 6.22852 12.458C8.26145 12.458 9.27791 12.458 9.90946 13.0896C10.541 13.7211 10.541 14.7376 10.541 16.7705C10.541 18.8034 10.541 19.8199 9.90946 20.4515C9.27791 21.083 8.26145 21.083 6.22852 21.083C4.19558 21.083 3.17912 21.083 2.54757 20.4515C1.91602 19.8199 1.91602 18.8034 1.91602 16.7705Z' fill='#1E2321' />
                                    <path d='M12.459 6.22949C12.459 4.19656 12.459 3.18009 13.0905 2.54854C13.7221 1.91699 14.7386 1.91699 16.7715 1.91699C18.8044 1.91699 19.8209 1.91699 20.4524 2.54854C21.084 3.18009 21.084 4.19656 21.084 6.22949C21.084 8.26242 21.084 9.27889 20.4524 9.91044C19.8209 10.542 18.8044 10.542 16.7715 10.542C14.7386 10.542 13.7221 10.542 13.0905 9.91044C12.459 9.27889 12.459 8.26242 12.459 6.22949Z' fill='#1E2321' />
                                </g>
                            </svg>
                        </button>
                        <button
                            type='button'
                            className={viewToggle === "line" ? 'active' : ''}
                            onClick={() => {
                                toggleViewListLine(true)
                                setIsSearchMode(false)
                                setValue('search', '')
                                onSearchChange('');
                            }}
                        >
                            <svg width='23' height='23' viewBox='0 0 23 23' fill='none' xmlns='http://www.w3.org/2000/svg'>
                                <g opacity='0.4'>
                                    <path d='M2.62891 4.27168C2.62891 3.18745 2.62891 2.64533 3.97622 2.30851C5.32352 1.97168 7.49199 1.97168 11.8289 1.97168C16.1658 1.97168 18.3343 1.97168 19.6816 2.30851C21.0289 2.64533 21.0289 3.18745 21.0289 4.27168C21.0289 5.35591 21.0289 5.89803 19.6816 6.23485C18.3343 6.57168 16.1658 6.57168 11.8289 6.57168C7.49199 6.57168 5.32352 6.57168 3.97622 6.23485C2.62891 5.89803 2.62891 5.35591 2.62891 4.27168Z' fill='#1E2321' />
                                    <path d='M2.62891 11.5002C2.62891 10.416 2.62891 9.87385 3.97622 9.53702C5.32352 9.2002 7.49198 9.2002 11.8289 9.2002C16.1658 9.2002 18.3343 9.2002 19.6816 9.53702C21.0289 9.87385 21.0289 10.416 21.0289 11.5002C21.0289 12.5844 21.0289 13.1265 19.6816 13.4634C18.3343 13.8002 16.1658 13.8002 11.8289 13.8002C7.49198 13.8002 5.32352 13.8002 3.97622 13.4634C2.62891 13.1265 2.62891 12.5844 2.62891 11.5002Z' fill='#1E2321' />
                                    <path d='M2.62891 18.7287C2.62891 17.6445 2.62891 17.1024 3.97622 16.7655C5.32352 16.4287 7.49198 16.4287 11.8289 16.4287C16.1658 16.4287 18.3343 16.4287 19.6816 16.7655C21.0289 17.1024 21.0289 17.6445 21.0289 18.7287C21.0289 19.8129 21.0289 20.3551 19.6816 20.6919C18.3343 21.0287 16.1658 21.0287 11.8289 21.0287C7.49198 21.0287 5.32352 21.0287 3.97622 20.6919C2.62891 20.3551 2.62891 19.8129 2.62891 18.7287Z' fill='#1E2321' />
                                </g>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default FilterClients;