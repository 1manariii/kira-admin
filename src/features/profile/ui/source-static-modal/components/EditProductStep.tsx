import { FC, useEffect, useRef, useState } from "react";
import { Button } from "shared/ui/form/button";
import { Input } from "shared/ui/form/input";
import AddImageIcon from "./icons/AddImageIcon";
import { useForm } from "react-hook-form";
import { ReactSelect } from "shared/ui/form/react-select";
import { MyOptionType } from "shared/ui/form/types";
import { useGetCountries, useGetCurrencies } from "features/utils/api";
import { URL_SITE } from "shared/constants/constants";
import { useAlertMessage } from "shared/hooks";
import FeedService from "shared/services/feed.service";
import BackIcon from "./icons/BackIcon";
import { TFeed } from "shared/services/types/feed.service";
import { da } from "date-fns/locale";
import { ReactSelectWarehouse } from "shared/ui/form/react-select-warehouse";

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

interface IProps {
    dataEditProduct: TFeed.SelfProduct;
    setDataEditProduct: (newData: TFeed.SelfProduct) => void;
    currenciesData: MyOptionType[];
    setPhotoFile: React.Dispatch<React.SetStateAction<File | null>>;
}

const EditProductStep: FC<IProps> = ({ dataEditProduct, setDataEditProduct, currenciesData, setPhotoFile }) => {
    const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null);
    const { control, watch, setValue } = useForm<FormData>({
        defaultValues: {
            name: dataEditProduct.name || '',
            article: dataEditProduct.article || '',
            manufacturer: dataEditProduct.manufacturer || '',
            description: dataEditProduct.description || '',
            price: dataEditProduct.price ? parseFloat(dataEditProduct.price.toString()).toFixed(1) : '0.0',
            currency: currenciesData.find(item => item.label === dataEditProduct.currency_id),
            stock_available: dataEditProduct.stock_available || '',
            stock_quantity: dataEditProduct.stock_quantity || '',
            transit_quantity: dataEditProduct.transit_quantity || '',
            width: dataEditProduct.width || 0,
            height: dataEditProduct.height || 0,
            depth: dataEditProduct.depth || 0,
            weight: dataEditProduct.weight || 0,
            image: dataEditProduct.media_urls && dataEditProduct.media_urls[0] || ''
        },
    });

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
        if (dataEditProduct) {
            setValue('name', dataEditProduct.name || '');
            setValue('article', dataEditProduct.article || '');
            setValue('manufacturer', dataEditProduct.manufacturer || '');
            setValue('description', dataEditProduct.description || '');
            setValue('price', dataEditProduct.price ? parseFloat(dataEditProduct.price.toString()).toFixed(1) : '0.0');
            setValue('currency', currenciesData.find(item => item.label === dataEditProduct.currency_id) as MyOptionType);
            setValue('stock_available', dataEditProduct.stock_available || 'уточняйте.');
            setValue('stock_quantity', dataEditProduct.stock_quantity || 'уточняйте.');
            setValue('transit_quantity', dataEditProduct.transit_quantity || 'уточняйте.');
            setValue('width', dataEditProduct.width || 0);
            setValue('height', dataEditProduct.height || 0);
            setValue('depth', dataEditProduct.depth || 0);
            setValue('weight', dataEditProduct.weight || 0);
            setValue('image', dataEditProduct.media_urls && dataEditProduct.media_urls[0] || '')
        }
    }, [dataEditProduct, currenciesData]);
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
        setDataEditProduct({
            id: dataEditProduct.id,
            name: name,
            article: article,
            description: description,
            price: price,
            currency_id: currency?.label || dataEditProduct.currency_id,
            stock_available: valueStockAvailable,
            stock_quantity: valueStockQuantity,
            transit_quantity: valueTransitQuantity,
            width: width,
            height: height,
            depth: depth,
            weight: weight,
            media_urls: [image],
            manufacturer: manufacturer
        })
    }, [name, article, manufacturer,
        description, price, currency,
        stock_available, stock_quantity,
        transit_quantity, width, height,
        depth, weight, image])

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
    useEffect(() => {
        const subscription = watch((value, { name }) => {
            if (name === 'photoFile') {
                setPhotoFile(value.photoFile as File | null);
            }
        });

        return () => subscription.unsubscribe();
    }, [watch, setPhotoFile]);
    return (
        <div className="modal__second-wrapper">
            <div className="modal__second-body">
                <div className="editproduct-wrapper">
                    <h3 className="editproduct-title">Основные данные</h3>
                    <div className="editproduct-form-one">
                        <Input control={control} name="name" label="Название" required info="Укажите точное и полное название товара без сокращений" />
                        <Input control={control} name="article" label="Артикул товара" info="Укажите артикул производителя" />
                        <Input control={control} name="manufacturer" label="Бренд или производитель" info="Укажите название компании-производителя" />
                        <Input control={control} name="description" label="Описание товара, до 6 000 символов" info="Напишите краткое описание товара" textArea />
                    </div>
                </div>

                <div className="editproduct-wrapper">
                    <h3 className="editproduct-title">Цена, остатки, условия продажи</h3>
                    <div className="editproduct-form-two">
                        <Input control={control} name="price" label="Цена" required info="Укажите цену товара" />
                        <ReactSelect
                            control={control}
                            name='currency'
                            label='Ваша валюта'
                            options={currenciesData}
                            disabled={!currenciesData}
                        />
                        <div className='editproduct-form-reactselect'>
                            <span className='editproduct-form-reactselect-title'>Доступно на складе</span>
                            <ReactSelectWarehouse control={control} name="stock_available" onClickChange={(value) => {
                                if (typeof (value.label.icon) === 'string') {
                                    setValue('stock_available', value.label.icon);
                                } else {
                                    setValue('stock_available', value.label.text)
                                }
                            }} warehouseActiveDefault={stock_available} />
                        </div>
                        <div className='editproduct-form-reactselect'>
                            <span className='editproduct-form-reactselect-title'>Количество на складе</span>
                            <ReactSelectWarehouse control={control} name="stock_quantity" onClickChange={(value) => {
                                if (typeof (value.label.icon) === 'string') {
                                    setValue('stock_quantity', value.label.icon);
                                } else {
                                    setValue('stock_quantity', value.label.text)
                                }
                            }} warehouseActiveDefault={stock_quantity} />
                        </div>
                        <div className='editproduct-form-reactselect'>
                            <span className='editproduct-form-reactselect-title'>Количество в транзите</span>
                            <ReactSelectWarehouse control={control} name="transit_quantity" onClickChange={(value) => {
                                if (typeof (value.label.icon) === 'string') {
                                    setValue('transit_quantity', value.label.icon);
                                } else {
                                    setValue('transit_quantity', value.label.text)
                                }
                            }} warehouseActiveDefault={transit_quantity} />
                        </div>
                    </div>
                </div>

                <div className="editproduct-wrapper">
                    <h3 className="editproduct-title">Габариты и вес с упаковкой</h3>
                    <div className="editproduct-form-three">
                        <Input control={control} name="width" label="Ширина, м" info="Укажите ширину товара с упаковкой в метрах" />
                        <Input control={control} name="height" label="Высота, м" info="Укажите высоту товара с упаковкой в метрах" />
                        <Input control={control} name="depth" label="Глубина, м" info="Укажите глубину товара с упаковкой в метрах" />
                        <Input control={control} name="weight" label="Вес, кг" info="Укажите вес товара с упаковкой в кг" />
                    </div>
                </div>

                <div className="editproduct-wrapper">
                    <h3 className="editproduct-title">Изображение</h3>
                    {!watch('photoFile') && (
                        <img src={image} alt="Предварительный просмотр" width={150} style={{ marginTop: '20px' }} />
                    )}
                    <div className="editproduct-form-four">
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
                                        setValue('image', dataEditProduct.media_urls[0]); // Можно оставить предыдущий URL пустым
                                    }}
                                >
                                    Удалить
                                </Button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default EditProductStep;

interface IPropsFooter {
    dataEditProduct: TFeed.SelfProduct;
    prevStep: () => void;
    onClose: () => void;
    photoFile: null | File;
    setPhotoFile: React.Dispatch<React.SetStateAction<File | null>>;
}

export const EditProductStepFooter: FC<IPropsFooter> = ({ prevStep, dataEditProduct, onClose, photoFile, setPhotoFile }) => {
    const { addAlertMessage } = useAlertMessage()

    const onUpdateOneProduct = async () => {
        try {
            // Формируем тело запроса без photo_url, если он пустой
            const productData = {
                name: dataEditProduct.name,

                // Остальные поля — только если имеют "истинное" значение
                ...(dataEditProduct.description && { description: dataEditProduct.description }),
                ...(dataEditProduct.price && { price: dataEditProduct.price }),
                ...(dataEditProduct.currency_id && { currency: dataEditProduct.currency_id }),
                ...(dataEditProduct.stock_available && { stock_available: dataEditProduct.stock_available }),
                ...(dataEditProduct.stock_quantity && { stock_quantity: dataEditProduct.stock_quantity }),
                ...(dataEditProduct.transit_quantity && { transit_quantity: dataEditProduct.transit_quantity }),
                ...(dataEditProduct.manufacturer && { manufacturer: dataEditProduct.manufacturer }),
                ...(dataEditProduct.height && { height: dataEditProduct.height }),
                ...(dataEditProduct.width && { width: dataEditProduct.width }),
                ...(dataEditProduct.depth && { depth: dataEditProduct.depth }),
                ...(dataEditProduct.weight && { weight: dataEditProduct.weight }),
                ...(dataEditProduct.article && { article: dataEditProduct.article }),
                ...(!photoFile && { photo_url: dataEditProduct.media_urls[0] })
            };

            console.log('Отправляем данные:', productData);

            await FeedService.updateOneProduct(productData, dataEditProduct.id);

            console.log('Товар создан с ID:', dataEditProduct.id);

            // // 2. Если выбран файл — загружаем фото
            if (photoFile) {
                console.log('Загружаем фото:', photoFile.name);
                await FeedService.updateProductPhoto(dataEditProduct.id, photoFile);
            }

            addAlertMessage('Изменения успешно сохраненны', 'success');
            onClose();
            setPhotoFile(null);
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
            <div></div>
            <button className="modal__second-footer__btn" onClick={onUpdateOneProduct}>Сохранить</button>
        </div>
    );
};
