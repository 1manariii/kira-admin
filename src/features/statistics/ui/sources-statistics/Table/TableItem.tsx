import { ProductWrapperFilter } from "entities/product"
import { warehouseList } from "features/product/constants"
import { WarehouseList } from "features/product/ui/product-filters/warehouseList"
import PhotoIcon from "features/profile/ui/source-static-modal/components/icons/PhotoIcon"
import { useGetCountries, useGetCurrencies } from "features/utils/api"
import { FC, useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { URL_SITE } from "shared/constants/constants"
import FeedService from "shared/services/feed.service"
import { TFeed } from "shared/services/types/feed.service"
import { TextToggle } from "shared/ui/collapsible"
import { Input } from "shared/ui/form/input"
import { ReactSelect } from "shared/ui/form/react-select"
import { ReactSelectWarehouse } from "shared/ui/form/react-select-warehouse"
import BasicSelect from "shared/ui/form/react-select-warehouse/BasicSelect"
import FlagSelect from "shared/ui/form/react-select-warehouse/FlagSelect"
import { MyOptionType } from "shared/ui/form/types"

interface IProps {
    item: TFeed.SelfProduct;
    onEditItem: () => void;
    currenciesData: MyOptionType[];
    selectDeleteProducts: number[];
    onSelectDeleteProduct: (id: number, all: boolean) => void;
    onSelectUpdateProduct: (newItem: TFeed.UpdateShortProduct) => void;
}

interface FormData {
    checkbox: boolean;
    price: string;
    currency: MyOptionType | null;
    stock_available: string;
}

const TableItem: FC<IProps> = ({ item, onEditItem, currenciesData, selectDeleteProducts, onSelectDeleteProduct, onSelectUpdateProduct }) => {
    const [selectedCurrency, setSelectedCurrency] = useState<MyOptionType | null>(null);
    const [dirtyFields, setDirtyFields] = useState<Record<string, boolean>>({});

    const methods = useForm<FormData>({
        defaultValues: {
            checkbox: selectDeleteProducts.includes(item.id),
            price: item.price ? parseFloat(item.price.toString()).toFixed(1) : '0.0',
            currency: currenciesData.find(i => i.label === item.currency_id) || null,
            stock_available: item.stock_available ? item.stock_available : "уточняйте.",
        },
        mode: 'onChange'
    });

    const {
        watch,
        control,
        setValue,
        formState
    } = methods;

    useEffect(() => {
        setValue('checkbox', selectDeleteProducts.includes(item.id));
    }, [selectDeleteProducts]);

    // Инициализация выбранной валюты
    useEffect(() => {
        const initialCurrency = currenciesData.find(i => i.label === item.currency_id) || null;
        setSelectedCurrency(initialCurrency);
        setValue('currency', initialCurrency);
    }, [currenciesData, item.currency_id]);

    const price = watch('price');
    const checkbox = watch('checkbox');
    const stock_available = watch('stock_available');

    // Отслеживаем изменения формы
    useEffect(() => {
        // @ts-ignore
        setDirtyFields(formState.dirtyFields);
    }, [formState.dirtyFields]);

    // Функция для получения текстового представления по количеству звезд
    const getStockTextByStars = (starsCount: number) => {
        const found = warehouseList.find(item => item.value === starsCount);
        return found ? found.label.text : "уточняйте.";
    };

    // Обработчик изменения BasicSelect
    const handleStockAvailableChange = (newValue: string) => {
        // Находим текстовое представление для выбранного значения
        const selectedValue = warehouseList.find(item => String(item.value) === newValue);
        const textValue = selectedValue ? selectedValue.label.text : "уточняйте.";

        // Устанавливаем новое значение в форму
        setValue('stock_available', textValue, { shouldDirty: true });
    };

    // Обработчик изменения валюты
    const handleCurrencyChange = (option: MyOptionType | null) => {
        setSelectedCurrency(option);
        setValue('currency', option, { shouldDirty: true });
    };

    useEffect(() => {
        const { price: priceDirty, stock_available: stockDirty, currency: currencyDirty } = dirtyFields;

        if (!priceDirty && !stockDirty && !currencyDirty) {
            return;
        }

        let valueStockAvailable = '';
        if (watch("stock_available") !== 'уточняйте.') {
            // Генерируем звездочки на основе текста
            const currentText = watch("stock_available");
            const foundItem = warehouseList.find(item => item.label.text === currentText);
            if (foundItem) {
                if (typeof foundItem.label.icon === 'string') {
                    valueStockAvailable = '*'.repeat(foundItem.value);
                }
            }
        }

        const newData = {
            id: item.id,
            stock_available: stockDirty ? valueStockAvailable : item.stock_available,
            price: priceDirty ? watch('price') : item.price,
            currency_id: currencyDirty && selectedCurrency ? selectedCurrency.label : item.currency_id
        };
        onSelectUpdateProduct(newData);
    }, [selectedCurrency, stock_available, price, dirtyFields]);

    // Функция для определения initialValue для BasicSelect
    const getInitialSelectValue = () => {
        // Если stock_available это "уточняйте." или пустая строка
        if (stock_available === "уточняйте." || !stock_available) {
            return '0';
        }

        // Если stock_available содержит звездочки, считаем их количество
        if (stock_available.includes('*')) {
            const starsCount = stock_available.length;
            const found = warehouseList.find(item => item.value === starsCount);
            return found ? String(found.value) : '0';
        }

        // Если stock_available содержит текстовое описание
        const found = warehouseList.find(item => item.label.text === stock_available);
        return found ? String(found.value) : '0';
    };
    const onClickSelect = (isOpen: boolean) => {
        const tableContainer = document.querySelector('.tableContainer');
        const appElement = document.querySelector('html') as HTMLElement;

        if (tableContainer instanceof HTMLElement) {
            tableContainer.style.overflow = isOpen ? 'hidden' : 'auto';
            appElement.style.overflowY = isOpen ? 'hidden' : '';
        }
    };
    return (
        <tr key={item.id}>
            <td>
                <Input
                    control={control}
                    type="checkbox"
                    name="checkbox"
                    checked={checkbox}
                    onChange={() => onSelectDeleteProduct(item.id, false)}
                />
            </td>
            <td>
                <div className="productInfo">
                    {item.media_urls && item.media_urls[0] !== 'None' ? (
                        <img src={item.media_urls[0]} alt="" className="productImage" />
                    ) : (
                        <PhotoIcon />
                    )}
                    <TextToggle text={item.name} lines={1} />
                </div>
            </td>
            <td>
                <BasicSelect
                    // label="Кол-во"
                    initialValue={getInitialSelectValue()}
                    onChange={handleStockAvailableChange}
                    onClickSelect={onClickSelect}
                />
            </td>
            <td>
                <Input control={control} name="price" className="productQuantity" />
            </td>
            <td>
                <FlagSelect
                    // label="Валюта"
                    value={selectedCurrency}
                    options={currenciesData}
                    onChange={handleCurrencyChange}
                    required
                />
            </td>
            <td>
                <button onClick={onEditItem}>
                    <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M3.83203 21.0833H7.66536M19.1654 21.0833H11.4987" stroke="#8A7DE7" strokeWidth="1.5" strokeLinecap="round" />
                        <path d="M13.3081 3.51032L14.0187 2.79972C15.1961 1.62234 17.105 1.62234 18.2823 2.79972C19.4597 3.97709 19.4597 5.88599 18.2823 7.06336L17.5717 7.77397M13.3081 3.51032C13.3081 3.51032 13.3969 5.02037 14.7293 6.35275C16.0617 7.68514 17.5717 7.77397 17.5717 7.77397M13.3081 3.51032L6.77513 10.0433C6.33264 10.4858 6.11139 10.707 5.92112 10.951C5.69667 11.2387 5.50424 11.5501 5.34723 11.8795C5.21413 12.1588 5.11518 12.4557 4.91729 13.0493L4.07875 15.5649M17.5717 7.77397L14.3053 11.0404M11.0388 14.3069C10.5963 14.7494 10.375 14.9707 10.1311 15.1609C9.84332 15.3854 9.53196 15.5778 9.20251 15.7348C8.92323 15.8679 8.6264 15.9669 8.03274 16.1648L5.5171 17.0033M5.5171 17.0033L4.90218 17.2083C4.61003 17.3057 4.28794 17.2296 4.07018 17.0119C3.85243 16.7941 3.77639 16.472 3.87378 16.1799L4.07875 15.5649M5.5171 17.0033L4.07875 15.5649" stroke="#8A7DE7" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                </button>
            </td>
        </tr>
    )
}

export default TableItem