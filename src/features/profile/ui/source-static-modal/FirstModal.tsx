import { FC, useEffect, useState } from 'react';
import ProductItem from './components/ProductItem';
import './firstModal.scss';
import Modal from './modal';
import FirstStep from './components/FirstStep';
import SecondStep, { SecondStepFooter } from './components/SecondStep';
import ExcelStep, { ExcelStepFooter } from './components/ExcelStep';
import ApiStep, { ApiStepFooter } from './components/ApiStep';
import EmailStep, { EmailStepFooter } from './components/EmailStep';
import XMLStep, { XMLStepFooter } from './components/XMLStep';
import AddNewProductStep, { AddNewProductStepFooter } from './components/AddNewProductStep';
import { data } from 'react-router';
import { TFeed } from 'shared/services/types/feed.service';
import { TProduct } from 'shared/services/types';
import EditProductStep, { EditProductStepFooter } from './components/EditProductStep';
import InstructionsStep from './components/InstructionsStep';
import { queryClient } from 'shared/libs/react-query';
import { URL_SITE } from 'shared/constants/constants';
import { useGetCountries, useGetCurrencies } from 'features/utils/api';
import { MyOptionType } from 'shared/ui/form/types';

interface IProps {
    show: boolean;
    setShow: () => void;
    defaultStep: number;
    initialEditProduct?: TFeed.SelfProduct;
}

const FirstModal: FC<IProps> = ({ show, setShow, defaultStep, initialEditProduct }) => {
    const [step, setStep] = useState<number>(defaultStep);
    const [email, setEmail] = useState<string>('');
    const [addProducts, setAddProducts] = useState<TProduct.Data[]>([])
    const [dataNewProduct, setDataNewProduct] = useState<TFeed.SearchProduct>({} as TFeed.SearchProduct)
    const [dataEditProduct, setDataEditProduct] = useState<TFeed.SelfProduct>(initialEditProduct as TFeed.SelfProduct);
    const [xml, setXML] = useState<string>('');
    const { data: dataCurrencies } = useGetCurrencies();
    const { data: dataCountries } = useGetCountries();
    const [currenciesData, setCurrenciesData] = useState<MyOptionType[]>([]);
    const [photoFile, setPhotoFile] = useState<null | File>(null)

    useEffect(() => {
        if (dataCurrencies && dataCountries) {
            const currenciesResponseData = dataCurrencies.map(i => {
                const foundFlag = dataCountries.find(k => k.id === i.country_id);
                return {
                    value: i.country_id,
                    label: i.id,
                    flag: URL_SITE + foundFlag?.flag
                };
            });

            setCurrenciesData(currenciesResponseData);
        }
    }, [dataCurrencies, dataCountries]);

    const titles = {
        1: 'Загрузка и обновление товаров',
        2: 'Добавление товара',
        3: 'Загрузка файла с товарами',
        4: 'Загрузка через API',
        5: 'Рассылка на email',
        6: 'Ссылка на yml файл',
        7: 'Добавление товара',
        8: 'Редактирование товара',
        9: 'Инструкция'
    }

    const subTitles = {
        1: '',
        2: 'Найдите товар — тогда вам останется заполнить несколько полей. Если подходящего товара нет, добавьте новый.',
        3: '',
        4: 'API-интеграция позволяет автоматически обновлять прайс-листы без ручного получения и обработки данных от поставщиков.',
        5: 'Введите email, с которого будет приходить рассылка с прайс-листом.',
        6: 'С помощью этого инструмента вы можете загружать товары, автоматизировать процесс обновления цен и остатков, обновлять основную информацию о товарах. Укажите ссылку на файл — остатки товаров, цены, характеристики и категории будут обновляться автоматически каждые 6 часов (с момента первой обработки файла), если вы выбрали соответствующие настройки.',
        7: '',
        8: '',
        9: ''
    }
    const footer = {
        1: null,
        2: <SecondStepFooter prevStep={() => {
            setStep(defaultStep);
            setAddProducts([])
        }} nextStep={() => setStep(7)} addProducts={addProducts} setAddProducts={setAddProducts} queryClient={queryClient} onClose={setShow} />,
        3: <ExcelStepFooter prevStep={() => setStep(1)} />,
        4: <ApiStepFooter prevStep={() => setStep(1)} onClose={setShow} />,
        5: <EmailStepFooter prevStep={() => setStep(1)} data={{ type: 'EMAIL', source: email }} onClose={setShow} />,
        6: <XMLStepFooter prevStep={() => setStep(1)} data={{ type: 'URL', source: xml }} onClose={setShow} />,
        7: <AddNewProductStepFooter prevStep={() => setStep(1)} dataNewProduct={dataNewProduct} onClose={setShow} photoFile={photoFile} setPhotoFile={setPhotoFile} />,
        8: <EditProductStepFooter prevStep={() => setStep(1)} dataEditProduct={dataEditProduct as TFeed.SelfProduct} onClose={setShow} photoFile={photoFile} setPhotoFile={setPhotoFile} />,
        9: ''
    }
    return (
        <Modal
            open={show}
            setShow={() => {
                setStep(defaultStep)
                setShow()
            }}
            title={titles[step as keyof typeof titles]}
            subTitle={subTitles[step as keyof typeof subTitles]}
            footer={footer[step as keyof typeof footer]}
        >
            {step === 1 ? <FirstStep nextStep={(value) => setStep(value)} /> : null}
            {step === 2 ? <SecondStep setAddProducts={setAddProducts} addProducts={addProducts} /> : null}
            {step === 3 ? <ExcelStep /> : null}
            {step === 4 ? <ApiStep /> : null}
            {step === 5 ? <EmailStep setEmail={setEmail} /> : null}
            {step === 6 ? <XMLStep setXML={setXML} /> : null}
            {step === 7 ? <AddNewProductStep dataNewProduct={dataNewProduct} setDataNewProduct={setDataNewProduct} currenciesData={currenciesData} setPhotoFile={setPhotoFile} /> : null}
            {step === 8 ? <EditProductStep dataEditProduct={initialEditProduct as TFeed.SelfProduct} setDataEditProduct={(newData: TFeed.SelfProduct) => setDataEditProduct(newData)} currenciesData={currenciesData} setPhotoFile={setPhotoFile} /> : null}
            {step === 9 ? <InstructionsStep /> : null}
        </Modal>
    );
}

export default FirstModal;