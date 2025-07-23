import { FC, useContext, useEffect, useState } from 'react';
import BackIcon from './icons/BackIcon';
import Empty from './icons/empty.svg';
import SearchIcon from './icons/SearchIcon';
import EmptyIcon from './icons/EmptyIcon';
import FeedService from 'shared/services/feed.service';
import { TFeed } from 'shared/services/types/feed.service';
import PhotoIcon from './icons/PhotoIcon';
import { Button } from 'shared/ui/form/button';
import { useAlertMessage, useQueryParams } from 'shared/hooks';
import { TProduct } from 'shared/services/types';
import { ProductService } from 'shared/services';
import CommonContext from 'services/AuthContext';
import { useProductList } from 'features/product/api';
import { useGetCountries } from 'features/utils/api';
import AddImageIcon from './icons/AddImageIcon';
import { ShowMore } from 'shared/ui/form/show-more';
import 'widgets/products/ProductPage.scss';
import { QueryClient } from '@tanstack/react-query';
import { Loader } from 'shared/ui/loader';
interface SecondStepIProps {
    addProducts: TProduct.Data[];
    setAddProducts: React.Dispatch<React.SetStateAction<TProduct.Data[]>>;
}

export default function SecondStep({ addProducts, setAddProducts }: SecondStepIProps) {
    const [search, setSearch] = useState('');
    const [products, setProducts] = useState<TProduct.Data[]>([])
    const [isLoading, setIsLoading] = useState(false)
    const [isLoadingMore, setIsLoadingMore] = useState(false)
    const { addAlertMessage } = useAlertMessage();
    const params = useQueryParams() as any;
    const [page, setPage] = useState<number>(1)
    const [maxPage, setMaxPage] = useState<number>(0)
    const onSearch = async () => {
        setAddProducts([])
        setIsLoading(true)
        const fields = [] as string[]
        await ProductService.getList({ search: search, fields, ...params, page: page }).then(res => {
            setMaxPage(res.data.num_pages as number);
            setProducts(res.data.results);
            if (maxPage === 0) {
                addAlertMessage(`Найденно ${res.data.count} продуктов`, 'info')
            }
        }).catch(err => {
            setMaxPage(0)
            setProducts([])
            addAlertMessage(`Не найдено товаров`, 'info')
        });
        setIsLoading(false)
    }

    const onShowMoreProducts = () => {
        setPage(prevState => prevState + 1)
        const fields = [] as string[]
        ProductService.getList({ search: search, fields, ...params, page: page }).then(res => {
            setMaxPage(res.data.num_pages as number);
            setProducts(prevState => [...prevState, ...res.data.results]);
        }).catch(err => {
            setMaxPage(0)
            setProducts([])
            addAlertMessage(`Не найдено товаров`, 'info')
        });
        setIsLoadingMore(false)
    }

    const selectAddProducts = (product: TProduct.Data) => {
        if (addProducts.includes(product)) {
            setAddProducts(prevState => prevState.filter(item => item !== product))
        } else {
            setAddProducts(prevState => [...prevState, product])
        }
    }

    return (
        <div className="modal__second-wrapper">
            <div className="modal__second-search__wrapper">
                <input
                    className="modal__second-search"
                    value={search}
                    placeholder="Введите артикул или часть названия"
                    onChange={(e) => setSearch(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                            onSearch()
                        }
                    }}
                />
                <div className="modal__second-icon" onClick={() => {
                    onSearch()
                }}>
                    <SearchIcon />
                </div>
            </div>
            {isLoading ? (
                <>
                    <Loader isStatic isMini />
                </>
            ) : (
                <>
                    {products.length === 0 && (
                        <div className="modal__second-empty">
                            <EmptyIcon />
                        </div>
                    )}
                    {products.length > 0 && (
                        <>
                            <div className='selfproduct-list'>
                                {products && products.map(product => (
                                    <div className='selfproduct-wrapper' key={product.id + product.article}>
                                        <div className='selfproduct-image'>{product.media_urls ?
                                            <img src={product.media_urls} alt={product.manufacturer} /> :
                                            <PhotoIcon />}
                                        </div>
                                        <h3>{product.name}</h3>
                                        <div className='selfproduct-bts'
                                            onClick={() => selectAddProducts(product)}
                                        >
                                            <Button className={addProducts.includes(product) ? `add` : ''}>{addProducts.includes(product) ? 'Добавлено' : 'Добавить'}</Button>
                                        </div>
                                    </div>
                                ))}
                                {isLoadingMore && (
                                    <Loader isStatic isMini />
                                )}
                                {page < maxPage && (
                                    <div className='next-previous-page'>
                                        <ShowMore
                                            onClick={() => {
                                                setIsLoadingMore(true)
                                                onShowMoreProducts()
                                            }}
                                        />
                                    </div>
                                )}
                            </div>

                        </>
                    )}
                </>
            )}
        </div>
    );
}


interface IProps {
    prevStep: () => void;
    nextStep: () => void;
    addProducts: TProduct.Data[];
    setAddProducts: React.Dispatch<React.SetStateAction<TProduct.Data[]>>;
    queryClient: QueryClient;
    onClose: () => void;
}

export const SecondStepFooter: FC<IProps> = ({ prevStep, nextStep, addProducts, setAddProducts, queryClient, onClose }) => {
    const { addAlertMessage } = useAlertMessage();
    const countAddProducts = addProducts.length;
    const submitAddManyProducts = async () => {
        try {
            const data = addProducts.map(product => {
                console.log(product.media_urls && { photo_url: product.media_urls[0] })
                return {
                    name: product.name,
                    article: product.article,
                    description: '',
                    price: product.price as string || '',
                    currency: product.currency_id || '',
                    stock_available: product.stock_available,
                    stock_quantity: product.stock_quantity,
                    transit_quantity: product.transit_quantity,
                    manufacturer: product.manufacturer,
                    weight: product.weight,
                    height: product.height,
                    width: product.weight,
                    depth: product.depth,
                    ...(product.media_urls && { photo_url: product.media_urls[0] })
                }
            });

            // Отправляем товары на сервер
            await FeedService.addManyProducts(data);

            // ✅ Обновляем UI: обновляем кэш
            queryClient.invalidateQueries({ queryKey: ['all self product list'] });
            queryClient.invalidateQueries({ queryKey: ['self product search'] });

            addAlertMessage('Выбранные товары успешно добавлены', 'success');
            setAddProducts([]); // очищаем выбранные товары
            onClose()
            location.reload();
        } catch (err) {
            addAlertMessage('Ошибка при добавлении товаров', 'error');
            console.error('Ошибка:', err);
        }
    };
    return (
        <div className="modal__second-footer">
            <div className="modal__second-footer__back" onClick={prevStep}>
                <BackIcon />
                <span>Назад</span>
            </div>
            <div className='modal__second-footer__actions'>
                {addProducts.length > 0 && (
                    <Button className='addselectbtn' onClick={submitAddManyProducts}>Добавить выбранные товары ({countAddProducts})</Button>
                )}
                <Button className="modal__second-footer__btn" onClick={nextStep}>Добавить новый товар</Button>
            </div>
        </div>
    );
};
