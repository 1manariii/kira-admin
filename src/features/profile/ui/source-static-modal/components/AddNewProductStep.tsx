
import { FC, useEffect, useRef, useState } from 'react';
import BackIcon from './icons/BackIcon';
import { Input } from 'shared/ui/form/input';
import { useForm } from 'react-hook-form';
import { Button } from 'shared/ui/form/button';
import AddImageIcon from './icons/AddImageIcon';
import FeedService from 'shared/services/feed.service';
import { TFeed } from 'shared/services/types/feed.service';
import { useAlertMessage } from 'shared/hooks';
import { ReactSelect } from 'shared/ui/form/react-select';
import { MyOptionType } from 'shared/ui/form/types';
import { useGetCountries, useGetCurrencies } from 'features/utils/api';
import { URL_SITE } from 'shared/constants/constants';
import { ReactSelectWarehouse } from 'shared/ui/form/react-select-warehouse';

interface FormData {
    name: string;
    article: string;
    manufacturer: string;
    description: string;
    price: string;
    currency: MyOptionType;
    stock_available: string;
    stock_quantity: string;
    transit_quantity: string;
    width: number;
    height: number;
    depth: number;
    weight: number;
    image: string;
    photoFile?: null | File,
}

interface AddNewProductStepIProps {
    dataNewProduct: TFeed.SearchProduct;
    setDataNewProduct: React.Dispatch<React.SetStateAction<TFeed.SearchProduct>>;
    currenciesData: MyOptionType[];
    setPhotoFile: React.Dispatch<React.SetStateAction<File | null>>;
}

export default function AddNewProductStep({
    dataNewProduct,
    setDataNewProduct,
    currenciesData,
    setPhotoFile
}: AddNewProductStepIProps) {
    const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null);
    const { control, watch, setValue } = useForm<FormData>({
        defaultValues: {
            name: dataNewProduct.name || '',
            article: dataNewProduct.article || '',
            manufacturer: dataNewProduct.manufacturer || '',
            description: dataNewProduct.description || '',
            price: dataNewProduct.price?.toString() || '',
            currency: currenciesData.find(item => item.label === dataNewProduct.currency) || {},
            stock_available: 'уточняйте.',
            stock_quantity: 'уточняйте.',
            transit_quantity: 'уточняйте.',
            width: dataNewProduct.width || 0,
            height: dataNewProduct.height || 0,
            depth: dataNewProduct.depth || 0,
            weight: dataNewProduct.weight || 0,
            image: '',
            photoFile: null,
        },
    });

    // Отслеживаем все поля
    const name = watch('name');
    const article = watch('article');
    const manufacturer = watch('manufacturer');
    const description = watch('description');
    const price = watch('price');
    const currency = watch('currency');
    const stock_available = watch('stock_available');
    const stock_quantity = watch('stock_quantity');
    const transit_quantity = watch('transit_quantity');
    const width = watch('width');
    const height = watch('height');
    const depth = watch('depth');
    const weight = watch('weight');
    const image = watch('image');
    const fileInputRef = useRef<HTMLInputElement>(null);
    const handleButtonClick = () => {
        fileInputRef.current?.click();
    };
    useEffect(() => {
        const subscription = watch((value, { name }) => {
            if (name === 'photoFile') {
                setPhotoFile(value.photoFile as File | null);
            }
        });

        return () => subscription.unsubscribe();
    }, [watch, setPhotoFile]);

    useEffect(() => {
        // Очищаем предыдущий URL, чтобы избежать утечек памяти
        if (imagePreviewUrl) {
            URL.revokeObjectURL(imagePreviewUrl);
        }

        const file = watch('photoFile');
        if (file) {
            // Создаем новый URL для выбранного файла
            const url = URL.createObjectURL(file);
            setImagePreviewUrl(url);
        } else {
            setImagePreviewUrl(null);
        }
    }, [watch('photoFile')]);

    // Обновляем dataNewProduct при любом изменении
    useEffect(() => {
        let valueStockAvailable = '';
        let valueStockQuantity = '';
        let valueTransitQuantity = '';
        if (watch("stock_available") !== 'уточняйте.') {
            for (let i = 0; i < watch("stock_available").length; i++) {
                valueStockAvailable += '*'
            }
        }
        if (watch("stock_quantity") !== 'уточняйте.') {
            for (let i = 0; i < watch("stock_quantity").length; i++) {
                valueStockQuantity += '*'
            }
        }
        if (watch("transit_quantity") !== 'уточняйте.') {
            for (let i = 0; i < watch("transit_quantity").length; i++) {
                valueTransitQuantity += '*'
            }
        }
        setDataNewProduct((prev) => ({
            ...prev,
            name,
            article: article ? article : '',
            manufacturer: manufacturer ? manufacturer : '',
            description,
            price: price,
            currency: currency.label as string,
            stock_available: stock_available ? valueStockAvailable : '',
            stock_quantity: stock_quantity ? valueStockQuantity : '',
            transit_quantity: transit_quantity ? valueTransitQuantity : '',
            width: width ? width : 0,
            height: height ? height : 0,
            depth: depth ? depth : 0,
            weight: weight ? weight : 0,
            photo_url: image ? image : ''
        }));
    }, [
        name,
        article,
        manufacturer,
        description,
        price,
        currency,
        stock_available,
        stock_quantity,
        transit_quantity,
        width,
        height,
        depth,
        weight,
        image,
        setDataNewProduct,
    ]);

    return (
        <div className="modal__second-wrapper">
            <div className="modal__second-body">
                <div className="addnewproduct-wrapper">
                    <h3 className="addnewproduct-title">Основные данные</h3>
                    <div className="addnewproduct-form-one">
                        <Input control={control} name="name" label="Название" required info="Укажите точное и полное название товара без сокращений" />
                        <Input control={control} name="article" label="Артикул товара" info="Укажите артикул производителя" />
                        <Input control={control} name="manufacturer" label="Бренд или производитель" info="Укажите название компании-производителя" />
                        <Input control={control} name="description" label="Описание товара, до 6 000 символов" info="Напишите краткое описание товара" textArea />
                    </div>
                </div>

                <div className="addnewproduct-wrapper">
                    <h3 className="addnewproduct-title">Цена, остатки, условия продажи</h3>
                    <div className="addnewproduct-form-two">
                        <Input control={control} name="price" label="Цена" required info="Укажите цену товара" />
                        <ReactSelect
                            control={control}
                            name='currency'
                            label='Ваша валюта'
                            options={currenciesData}
                            disabled={!currenciesData}
                        />
                        <div className='addnewproduct-form-reactselect'>
                            <span className='addnewproduct-form-reactselect-title'>Доступно на складе</span>
                            <ReactSelectWarehouse control={control} name="stock_available" onClickChange={(value) => {
                                if (typeof (value.label.icon) === 'string') {
                                    setValue('stock_available', value.label.icon, { shouldDirty: true });
                                } else {
                                    setValue('stock_available', value.label.text, { shouldDirty: true })
                                }
                            }} warehouseActiveDefault={stock_available} />
                        </div>
                        <div className='addnewproduct-form-reactselect'>
                            <span className='addnewproduct-form-reactselect-title'>Количество на складе</span>
                            <ReactSelectWarehouse control={control} name="stock_quantity" onClickChange={(value) => {
                                if (typeof (value.label.icon) === 'string') {
                                    setValue('stock_quantity', value.label.icon, { shouldDirty: true });
                                } else {
                                    setValue('stock_quantity', value.label.text, { shouldDirty: true })
                                }
                            }} warehouseActiveDefault={stock_quantity} />
                        </div>
                        <div className='addnewproduct-form-reactselect'>
                            <span className='addnewproduct-form-reactselect-title'>Количество в транзите</span>
                            <ReactSelectWarehouse control={control} name="transit_quantity" onClickChange={(value) => {
                                if (typeof (value.label.icon) === 'string') {
                                    setValue('transit_quantity', value.label.icon, { shouldDirty: true });
                                } else {
                                    setValue('transit_quantity', value.label.text, { shouldDirty: true })
                                }
                            }} warehouseActiveDefault={transit_quantity} />
                        </div>
                    </div>
                </div>

                <div className="addnewproduct-wrapper">
                    <h3 className="addnewproduct-title">Габариты и вес с упаковкой</h3>
                    <div className="addnewproduct-form-three">
                        <Input control={control} name="width" label="Ширина, м" info="Укажите ширину товара с упаковкой в метрах" />
                        <Input control={control} name="height" label="Высота, м" info="Укажите высоту товара с упаковкой в метрах" />
                        <Input control={control} name="depth" label="Глубина, м" info="Укажите глубину товара с упаковкой в метрах" />
                        <Input control={control} name="weight" label="Вес, кг" info="Укажите вес товара с упаковкой в кг" />
                    </div>
                </div>

                <div className="addnewproduct-wrapper">
                    <h3 className="addnewproduct-title">Изображение</h3>
                    {!watch('photoFile') && (
                        <img src={image} alt="Предварительный просмотр" width={150} style={{ marginTop: '20px' }} />
                    )}
                    <div className="addnewproduct-form-four">
                        {!watch('photoFile') ? (
                            <>
                                <Input
                                    control={control}
                                    name="image"
                                    label="Ссылка на изображение"
                                    info="Введите URL изображения или загрузите файл"
                                />
                                <label className="custom-file-upload" htmlFor="upload-photo-input">
                                    <input
                                        id="upload-photo-input"
                                        type="file"
                                        accept="image/*"
                                        ref={fileInputRef}
                                        style={{ display: 'none' }}
                                        onChange={(e) => {
                                            if (e.target.files && e.target.files[0]) {
                                                const file = e.target.files[0];
                                                setValue('photoFile', file, { shouldDirty: true });
                                                setValue('image', '');
                                            }
                                        }}
                                    />
                                    <Button type="button" onClick={() => handleButtonClick()}>
                                        <AddImageIcon />
                                    </Button>
                                </label>
                            </>
                        ) : (
                            <div className="uploaded-file-info" style={{
                                width: "100%",
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center"
                            }}>
                                <div style={{ display: 'flex', flexDirection: 'column' }}>
                                    {imagePreviewUrl && <img src={imagePreviewUrl} alt="Предварительный просмотр" width={150} />}
                                    <span>Фото: {watch('photoFile')?.name}</span>
                                </div>
                                <Button
                                    mode="landing"
                                    type="button"
                                    onClick={() => {
                                        setValue('photoFile', null);
                                        setValue('image', ''); // Можно оставить предыдущий URL пустым
                                    }}
                                >
                                    Удалить
                                </Button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div >
    );
}


interface IProps {
    dataNewProduct: TFeed.SearchProduct;
    prevStep: () => void;
    onClose: () => void;
    photoFile: null | File;
    setPhotoFile: React.Dispatch<React.SetStateAction<File | null>>;
}

export const AddNewProductStepFooter: FC<IProps> = ({ prevStep, dataNewProduct, onClose, photoFile, setPhotoFile }) => {
    const { addAlertMessage } = useAlertMessage()
    const onAddOneProduct = async () => {
        try {
            // Формируем тело запроса без photo_url, если он пустой
            const productData = {
                name: dataNewProduct.name,

                // Остальные поля — только если имеют "истинное" значение
                ...(dataNewProduct.description && { description: dataNewProduct.description }),
                ...(dataNewProduct.price && { price: dataNewProduct.price }),
                ...(dataNewProduct.currency && { currency: dataNewProduct.currency }),
                ...(dataNewProduct.stock_available && { stock_available: dataNewProduct.stock_available }),
                ...(dataNewProduct.stock_quantity && { stock_quantity: dataNewProduct.stock_quantity }),
                ...(dataNewProduct.transit_quantity && { transit_quantity: dataNewProduct.transit_quantity }),
                ...(dataNewProduct.manufacturer && { manufacturer: dataNewProduct.manufacturer }),
                ...(dataNewProduct.height && { height: dataNewProduct.height }),
                ...(dataNewProduct.width && { width: dataNewProduct.width }),
                ...(dataNewProduct.depth && { depth: dataNewProduct.depth }),
                ...(dataNewProduct.weight && { weight: dataNewProduct.weight }),
                ...(dataNewProduct.article && { article: dataNewProduct.article }),
                ...(dataNewProduct.photo_url && { photo_url: dataNewProduct.photo_url })
            };

            console.log('Отправляем данные:', productData);

            // 1. Создаём товар
            const response = await FeedService.addOneProduct(productData);
            const newProduct = response.data;
            if (!newProduct.id) {
                throw new Error('Сервер не вернул ID товара');
            }

            console.log('Товар создан с ID:', newProduct.id);

            // // 2. Если выбран файл — загружаем фото
            if (photoFile) {
                console.log('Загружаем фото:', photoFile.name);
                await FeedService.updateProductPhoto(newProduct.id, photoFile);
            }

            addAlertMessage('Товар успешно добавлен', 'success');
            onClose();
            setPhotoFile(null)
            location.reload();
        } catch (err: any) {
            console.error('Ошибка при создании товара:', err);
            addAlertMessage(
                `Ошибка: ${err.message || err.toString()}`,
                'error'
            );
        }
    };

    return (
        <div className="modal__second-footer">
            <div className="modal__second-footer__back" onClick={prevStep}>
                <BackIcon />
                <span>Назад</span>
            </div>
            <button className="modal__second-footer__btn" onClick={onAddOneProduct}>Сохранить</button>
        </div>
    );
};
