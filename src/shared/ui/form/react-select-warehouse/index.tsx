import clsx from 'clsx';
import { warehouseList } from 'features/product/constants';
import { FC, ReactNode, useState } from 'react';
import { Controller } from 'react-hook-form';
import './styles.scss'
import { useOutsideClick } from 'shared/hooks';

interface ReactSelectWarehouseProps {
    control: any;
    name: string;
    rules?: any;
    label?: string;
    className?: string;
    onClickChange: (value: {
        label: {
            icon: string | ReactNode,
            text: string,
        },
        value: number
    }) => void;
    warehouseActiveDefault: string;
}

export const ReactSelectWarehouse: FC<ReactSelectWarehouseProps> = ({
    control,
    name,
    rules,
    label,
    className,
    onClickChange,
    warehouseActiveDefault
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const { ref, isActive, setIsActive } = useOutsideClick(setIsOpen);
    const selected = warehouseList.find((item) => {
        if (warehouseActiveDefault === null || item.label.text === 'уточняйте.') {
            return item
        } else if (typeof (warehouseActiveDefault) === 'string' && (item.label.icon as string).length === warehouseActiveDefault.length) {
            return item
        }
    });
    return (
        <Controller
            name={name}
            control={control}
            rules={rules}
            render={({ field: { value, onChange } }) => {
                return (
                    <div className="warehouse-trigger__wrapper" ref={ref}>
                        {label && <div className="input-placeholder">{label}</div>}

                        {/* Триггер выпадающего списка */}
                        <div
                            className={`warehouse-trigger ${isOpen && "active"}`}
                            onClick={() => setIsOpen(!isOpen)}
                        >
                            <div className="warehouse-trigger-value">
                                {selected ? (
                                    <>
                                        {typeof (selected.label.icon) === 'string' ? (
                                            <span style={{ color: '#8a7de7', display: 'flex', alignItems: 'center' }}>{selected.label.icon}</span>
                                        ) : (
                                            <>
                                                <span>{selected.label.text}</span>
                                            </>
                                        )}
                                    </>
                                ) : (
                                    'Выберите склад'
                                )}
                            </div>
                            <div className="warehouse-trigger-arrow">
                                <svg height="20" width="20" viewBox="0 0 20 20" aria-hidden="true" focusable="false" className="css-tj5bde-Svg"><path d="M4.516 7.548c0.436-0.446 1.043-0.481 1.576 0l3.908 3.747 3.908-3.747c0.533-0.481 1.141-0.446 1.574 0 0.436 0.445 0.408 1.197 0 1.615-0.406 0.418-4.695 4.502-4.695 4.502-0.217 0.223-0.502 0.335-0.787 0.335s-0.57-0.112-0.789-0.335c0 0-4.287-4.084-4.695-4.502s-0.436-1.17 0-1.615z"></path></svg>
                            </div>
                        </div>
                        {isOpen && (
                            <div className='warehouse-dropdown'>
                                {warehouseList.map(v => {
                                    return (
                                        <div
                                            onClick={() => {
                                                onClickChange(v);
                                                setIsOpen(false)
                                            }}
                                            className={`warehouse-item ${warehouseActiveDefault === v.label.icon && 'active'}`}
                                            key={v.value}
                                        >
                                            <span style={{ color: '#8a7de7' }}>{v.label.icon}</span> <span>{v.label.text}</span>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                );
            }}
        />
    );
};


