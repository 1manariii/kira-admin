
import { FC, useState } from 'react';
import BackIcon from './icons/BackIcon';
import { Input } from 'shared/ui/form/input';
import { useForm } from 'react-hook-form';
import { useAlertMessage } from 'shared/hooks';
import { useFeedActions } from 'features/feed/api';
import { TFeed } from 'shared/services/types/feed.service';

interface FormData {
    xml: string;
}

export default function XMLStep({ setXML }: { setXML: React.Dispatch<React.SetStateAction<string>> }) {
    const { control, handleSubmit, formState: { errors }, getValues } = useForm<FormData>({
        defaultValues: {
            xml: '',
        },
    });
    return (
        <div className="modal__second-wrapper">
            <Input control={control} name='xml' label='https://' onChange={() => setXML(getValues().xml)} />
            <p><a
                href={`https://kira.pw/media/feed/examples/XML%20manual.pdf`}
                download={'Инструкция для XML'}
                target="_blank"
            >Скачать</a> инструкцию</p>
        </div>
    );
}


interface IProps {
    prevStep: () => void;
    data: TFeed.Source;
    onClose: () => void;
}

export const XMLStepFooter: FC<IProps> = ({ prevStep, data, onClose }) => {
    const { onAddSourcePriceList } = useFeedActions();
    const { addAlertMessage } = useAlertMessage()
    const onAddSource = (data: TFeed.Source) => {
        // Вызываем мутацию с данными
        onAddSourcePriceList.mutateAsync({
            type: data.type,
            source: data.source,
        })
            .then((response) => {
                addAlertMessage('Успешно отправлено', 'success');
                onClose();
            })
            .catch((error) => {
                addAlertMessage('Ошибка при отправке', 'error');
                console.log(error)
            });
    };
    return (
        <div className="modal__second-footer">
            <div className="modal__second-footer__back" onClick={prevStep}>
                <BackIcon />
                <span>Назад</span>
            </div>
            <button className="modal__second-footer__btn" onClick={() => onAddSource(data)}>Сохранить</button>
        </div>
    );
};
