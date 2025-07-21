import { FC } from 'react';
import BackIcon from './icons/BackIcon';
import { Input } from 'shared/ui/form/input';
import { useForm } from 'react-hook-form';
import { useFeedActions } from 'features/feed/api';
import { useAlertMessage } from 'shared/hooks';
import { TFeed } from 'shared/services/types/feed.service';

interface FormData {
  email: string;
}

export default function EmailStep({ setEmail }: { setEmail: React.Dispatch<React.SetStateAction<string>> }) {
    const { control, handleSubmit, formState: { errors }, getValues } = useForm<FormData>({
        defaultValues: {
            email: '',
        },
    });

    

    return (
        <div className="modal__second-wrapper">
            <Input control={control} name="email" label="Введите email" onChange={()=>setEmail(getValues().email)} />
        </div>
    );
}

interface IProps {
    prevStep: () => void;
    data: TFeed.Source;
    onClose: () => void;
}

export const EmailStepFooter: FC<IProps> = ({ prevStep, data, onClose }) => {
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
                onClose()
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
            <button type="submit" className="modal__second-footer__btn" onClick={() => onAddSource(data)}>
                Сохранить
            </button>
        </div>
    );
};