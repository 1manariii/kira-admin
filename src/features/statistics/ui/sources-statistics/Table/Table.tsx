import { FC, useEffect, useState } from 'react';
import { TFeed } from 'shared/services/types/feed.service';
import TableItem from './TableItem';
import FirstModal from 'features/profile/ui/source-static-modal/FirstModal';
import { MyOptionType } from 'shared/ui/form/types';
import { useForm } from 'react-hook-form';
import { Input } from 'shared/ui/form/input';

import './Table.scss';
import SelectDeleteItemsModal from '../SelectDeleteItemsModal/SelectDeleteItemsModal';
import SelectUpdateItemsModal from '../SelectUpdateItemsModal/SelectUpdateItemsModal';
import { useFeedActions } from 'features/feed/api';
import { useAlertMessage } from 'shared/hooks';

interface IProps {
    data: TFeed.SelfProduct[];
    currenciesData: MyOptionType[];
}

interface FormData {
    checkboxAll: boolean;
}

const Table: FC<IProps> = ({ data, currenciesData }) => {
    const [isShowModalEdit, setIsShowModalEdit] = useState(false)
    const [isShowModalUpdate, setIsShowModalUpdate] = useState(false)
    const [isShowSelectModal, setIsShowSelectModal] = useState(false)
    const [editItem, setEditItem] = useState<TFeed.SelfProduct>({} as TFeed.SelfProduct)
    const [selectDeleteProducts, setSelectDeleteProducts] = useState<number[]>([])
    const [selectUpdateProducts, setSelectUpdateProducts] = useState<TFeed.UpdateShortProduct[]>([])
    const { onCheckSupplier } = useFeedActions()
    const { addAlertMessage } = useAlertMessage()
    const { control, watch, setValue } = useForm<FormData>({
        defaultValues: {
            checkboxAll: false
        }
    });

    const checkboxAll = watch('checkboxAll')

    const onEditItem = (item: TFeed.SelfProduct) => {
        onCheckSupplier.mutate(undefined, {
            onSuccess: () => {
                // Пользователь — поставщик → открываем форму
                setEditItem(item)
                setIsShowModalEdit(true)
            },
            onError: (error) => {
                if (error.message === 'Forbidden') {
                    addAlertMessage('Вы не являетесь поставщиком', 'error');
                } else {
                    addAlertMessage('Ошибка при проверке статуса поставщика', 'error');
                    console.error('Ошибка:', error);
                }
            }
        });
    };

    const onSelectUpdateProduct = (newItem: TFeed.UpdateShortProduct) => {
        if (selectUpdateProducts.find(prevItem => prevItem.id === newItem.id)) {
            setSelectUpdateProducts(prevState => prevState.map(prevItem => prevItem.id === newItem.id ? newItem : prevItem))
        } else {
            setSelectUpdateProducts(prevState => [...prevState, newItem])
        }
    };

    const onSelectDeleteProduct = (id: number, all: boolean) => {
        if (all) {
            if (selectDeleteProducts.length === data.length) {
                setSelectDeleteProducts([]);
                setValue('checkboxAll', false)
            } else {
                const allIds = data.map(item => item.id);
                setSelectDeleteProducts(allIds);
                setValue('checkboxAll', true)
            }
        } else {
            if (selectDeleteProducts.includes(id)) {
                setSelectDeleteProducts(prev => prev.filter(productId => productId !== id));
                setValue('checkboxAll', false)
            } else {
                setSelectDeleteProducts(prev => {
                    if ([...prev, id].length === data.length) {
                        setValue('checkboxAll', true)
                    }
                    return [...prev, id]
                });
            }
        }
    };

    useEffect(() => {
        if (selectDeleteProducts.length > 0) {
            setIsShowSelectModal(true)
            setSelectUpdateProducts([])
        } else {
            setIsShowSelectModal(false)
        }
    }, [selectDeleteProducts])

    useEffect(() => {
        if (selectUpdateProducts.length > 0) {
            setIsShowModalUpdate(true)
            if (checkboxAll) {
                onSelectDeleteProduct(0, true)
            } else {
                setSelectDeleteProducts([])
            }
        } else {
            setIsShowModalUpdate(false)
        }
    }, [selectUpdateProducts])

    useEffect(() => {
        const appElement = document.querySelector('html') as HTMLElement;
        if (isShowModalEdit) {
            appElement.style.overflowY = 'hidden';
        } else {
            appElement.style.overflowY = '';
        }

        return () => {
            appElement.style.overflowY = '';
        };
    }, [isShowModalEdit])
    return (
        <>
            <div className="tableContainer">
                <table>
                    <thead>
                        <tr>
                            <th className='checkbox-th'><Input control={control} type="checkbox" name="checkboxAll" onChange={() => onSelectDeleteProduct(0, true)} /></th>
                            <th>Название</th>
                            <th className="quantity-th">Количество</th>
                            <th className="price-th">Стоимость</th>
                            <th className="currency-th">Валюта</th>
                            <th className="action-btn-th"></th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((item) => (
                            <>
                                <tr className='transperent-tr'></tr>
                                <TableItem
                                    key={item.id}
                                    item={item}
                                    onEditItem={() => onEditItem(item)}
                                    currenciesData={currenciesData}
                                    selectDeleteProducts={selectDeleteProducts}
                                    onSelectDeleteProduct={onSelectDeleteProduct}
                                    onSelectUpdateProduct={onSelectUpdateProduct} />
                            </>
                        ))}
                    </tbody>
                </table>
            </div>
            <SelectDeleteItemsModal isShow={isShowSelectModal}
                selectDeleteProducts={selectDeleteProducts}
                allProducts={data.length === selectDeleteProducts.length}
                onClickSelect={() => {
                    onSelectDeleteProduct(0, true)
                }}
                onClose={() => {
                    setSelectDeleteProducts([])
                    setValue('checkboxAll', false)
                }} />

            <SelectUpdateItemsModal
                isShow={isShowModalUpdate}
                selectUpdateProducts={selectUpdateProducts}
                onClose={() => {
                    setSelectUpdateProducts([])
                    setIsShowModalUpdate(false)
                }} />

            {/* Окно полного редактирования */}
            <FirstModal show={isShowModalEdit} setShow={() => setIsShowModalEdit(false)} defaultStep={8} initialEditProduct={editItem} />
        </>
    );
};

export default Table;