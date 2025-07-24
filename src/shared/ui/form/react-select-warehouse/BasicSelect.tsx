import * as React from 'react';
import Box from '@mui/material/Box';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select, { SelectChangeEvent } from '@mui/material/Select';
import { warehouseList } from 'features/product/constants';

interface IProps {
    label?: string;
    initialValue: string;
    onChange: (value: string) => void; // Добавляем проп для обработки изменений
}

export default function BasicSelect({ label, initialValue, onChange }: IProps) {
    const [value, setValue] = React.useState(initialValue || '');

    const onChangeValue = (event: SelectChangeEvent) => {
        const newValue = event.target.value;
        setValue(newValue);
        onChange(newValue); // Передаем изменение родителю
    };

    return (
        <Box sx={{ minWidth: 120 }}>
            <FormControl fullWidth>
                <InputLabel id="select-stock-available">{label}</InputLabel>
                <Select
                    labelId="select-stock-available"
                    id="select-stock-available"
                    value={value}
                    label={label}
                    onChange={onChangeValue}
                >
                    {warehouseList.map(v => (
                        <MenuItem key={v.value} value={String(v.value)} style={{
                            display: "grid",
                            gridTemplateColumns: "1fr 1fr",
                            gap: "20px",
                            alignItems: "start", // выравнивание по верхнему краю
                            justifyItems: "stretch"
                        }}>
                            <span style={{
                                color: "rgb(138, 125, 231)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                width: "100%"
                            }}>{v.label.icon}</span>
                            {/* <span className='mui-none'>—</span> */}
                            < span className='mui-none' > {v.label.text}</span>
                        </MenuItem>
                    ))}
                </Select>
            </FormControl >
        </Box >
    );
}