import { FC, useEffect, useState } from 'react';
import BackIcon from './icons/BackIcon';
import { Input } from 'shared/ui/form/input';
import { useForm, useWatch } from 'react-hook-form';
import { Button } from 'shared/ui/form/button';
import CopyIcon from './icons/CopyIcon';
import FeedService from 'shared/services/feed.service';
import { copyToClipboard } from 'shared/utils';
import { useAlertMessage } from 'shared/hooks';
import { usePriceList } from 'features/feed/api';

export default function ApiStep() {
    const [token, setToken] = useState<null | string>(null);
    const { data: dataPriceList, error } = usePriceList();
    const { addAlertMessage } = useAlertMessage();

    // Инициализируем форму с начальным значением
    const { control, handleSubmit, formState: { errors }, setValue } = useForm({
        defaultValues: {
            api: '', // можно оставить пустым, а потом подставить token
        },
    });

    const setTokenFetch = async () => {
        try {
            const { data: tokenData } = await FeedService.getToken();
            setToken(tokenData.token);
            setValue('api', tokenData.token); // обновляем значение в форме
        } catch (error) {
            console.error(error);
        }
    };

    // @ts-ignore
    const isNotHaveCompany = error?.response?.status === 403;

    const copyToken = async () => {
        try {
            if (token) {
                await copyToClipboard(token);
                addAlertMessage('Токен скопирован в буфер обмена', 'info');
            } else {
                if (isNotHaveCompany) {
                    addAlertMessage(
                        'Компания/пользователь не является поставщиком/партнёром',
                        'error'
                    );
                }
            }
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        setTokenFetch();
    }, []);
    
    return (
        <div className="modal__second-wrapper">
            <div className='apistep-wrapper'>
                <Input control={control} name='api' label='Токен' />
                <Button onClick={copyToken}>
                    <CopyIcon />
                </Button>
            </div>

            <p>
                <a
                    href={`https://kira.pw/media/feed/examples/API%20manual.pdf `}
                    download={'Инструкция для API'}
                    target="_blank"
                >
                    Скачать
                </a> инструкцию
            </p>
        </div>
    );
}

interface IProps {
    prevStep: () => void;
    onClose: () => void;
}

export const ApiStepFooter: FC<IProps> = ({ prevStep,onClose }) => {
    return (
        <div className="modal__second-footer">
            <div className="modal__second-footer__back" onClick={prevStep}>
                <BackIcon />
                <span>Назад</span>
            </div>
            <button className="modal__second-footer__btn" onClick={onClose}>Сохранить</button>
        </div>
    );
};