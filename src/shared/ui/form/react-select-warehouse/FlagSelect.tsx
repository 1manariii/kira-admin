import { FC, useState, useEffect } from 'react';
import {
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  SelectChangeEvent,
  Typography
} from '@mui/material';
import { MyOptionType } from '../types';

interface FlagSelectProps {
    label: string;
    value?: MyOptionType | null;
    options: MyOptionType[];
    onChange: (option: MyOptionType | null) => void;
    required?: boolean;
    disabled?: boolean;
    error?: string;
    className?: string;
    placeholder?: string;
}

const FlagSelect: FC<FlagSelectProps> = ({
    label,
    value,
    options,
    onChange,
    required = false,
    disabled = false,
    error,
    className,
    placeholder = 'Выберите...',
}) => {
    const [localValue, setLocalValue] = useState<string>('');

    // Синхронизируем локальное состояние с пропсами
    useEffect(() => {
        setLocalValue(value?.value?.toString() || '');
    }, [value]);

    const handleChange = (event: SelectChangeEvent<string>) => {
        const selectedValue = event.target.value;
        setLocalValue(selectedValue);
        
        // Находим выбранную опцию и передаем родителю
        const selectedOption = options.find(option => option.value.toString() === selectedValue) || null;
        onChange(selectedOption);
    };

    // Компонент для отображения опции с флагом
    const FlagOption: FC<{ option: MyOptionType }> = ({ option }) => (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, py: 0.5 }}>
            {option.flag && (
                <img 
                    src={option.flag} 
                    alt={option.label} 
                    width="20" 
                    height="14"
                    style={{ objectFit: 'cover' }}
                />
            )}
            <Typography variant="body2">{option.label}</Typography>
        </Box>
    );

    return (
        <Box sx={{ minWidth: 120 }} className={className}>
            <FormControl 
                fullWidth 
                required={required}
                disabled={disabled}
                error={!!error}
            >
                <InputLabel id="flag-select-label">{label}</InputLabel>
                <Select
                    labelId="flag-select-label"
                    value={localValue}
                    onChange={handleChange}
                    label={label}
                    displayEmpty
                    renderValue={(selected) => {
                        if (!selected) {
                            return <em>{placeholder}</em>;
                        }
                        
                        const selectedOption = options.find(opt => opt.value.toString() === selected);
                        return selectedOption ? (
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                {selectedOption.flag && (
                                    <img 
                                        src={selectedOption.flag} 
                                        alt={selectedOption.label} 
                                        width="20" 
                                        height="14"
                                    />
                                )}
                                <span>{selectedOption.label}</span>
                            </Box>
                        ) : placeholder;
                    }}
                >
                    {options.map((option) => (
                        <MenuItem 
                            key={option.value} 
                            value={option.value.toString()}
                            sx={{ 
                                display: 'flex', 
                                alignItems: 'center', 
                                gap: 1,
                                py: 1
                            }}
                        >
                            <FlagOption option={option} />
                        </MenuItem>
                    ))}
                </Select>
                
                {error && (
                    <Typography 
                        color="error" 
                        variant="caption" 
                        sx={{ mt: 0.5, display: 'block' }}
                    >
                        {error}
                    </Typography>
                )}
            </FormControl>
        </Box>
    );
};

export default FlagSelect;