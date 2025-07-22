import { FC, useState } from 'react';
import BackIcon from './icons/BackIcon';
import SearchIcon from './icons/SearchIcon';
import { Button } from 'shared/ui/form/button';
import DownLoadIcon from './icons/DownloadIcon';
import FileUpload from './FileUpload';
import { useAlertMessage } from 'shared/hooks';
import { useFeedStore } from 'app/store';
import { useFeedActions, usePriceList } from 'features/feed/api';
import { TFeed } from 'shared/services/types/feed.service';

export default function ExcelStep() {
    const excelExample = 'https://kira.pw/media/feed/examples/feed_example.xlsx'
    const { addAlertMessage } = useAlertMessage()
    const { onUpdatePriceList } = useFeedActions();
    const { onAddTaskId, taskId } = useFeedStore();
    const [fileName, setFileName] = useState<null | string>(null)
    const { data: dataPriceList, error } = usePriceList();
    const dateStr = dataPriceList?.files[dataPriceList?.files.length - 1].updated_at as string;
    const date = new Date(dateStr);
    const lastFile = dataPriceList?.files[dataPriceList?.files.length - 1].file
    const formattedDateLastFile = date.toLocaleDateString('ru-RU'); 

    const onFilesSelected = async (files: FileList | null) => {
        if (files && files.length > 0) {
            try {
                const { data: response } = await onUpdatePriceList.mutateAsync({
                    file: files[0],
                    type: 'XLS'
                });
                onAddTaskId(response.task_id);
                addAlertMessage('Прайс лист отправлен на проверку', 'info');
            } catch (error: any) {
                addAlertMessage(error, 'error');
            }
        }
    };
    return (
        <div className="modal__second-wrapper">
            <div className='info__steplist-wrapper'>
                <div className='info__steplist-block'>
                    <div className='info__step-block'>
                        <p className='info__step-block-title'>1. Ознакомьтесь с инструкцией</p>
                        <a
                            href={`https://kira.pw/media/feed/examples/XLSX%20manual.pdf`}
                            download={'Инструкция для XLSX'}
                            target="_blank"
                        >
                            <Button>Посмотреть инструкцию</Button></a>
                    </div>
                    <div className='info__step-block'>
                        <p className='info__step-block-title'>2. Скачайте шаблон</p>
                        <p className='info__step-block-subtitle'>Скачайте Excel-шаблон, заполните его и загрузите получившийся файл.</p>
                        <a href={excelExample} download={'Шаблон для XLSX'}><Button>Скачать шаблон <DownLoadIcon /></Button></a>
                    </div>
                </div>
                <div className='info__steplist-block'>
                    <div className='info__step-block'>
                        <p className='info__step-block-title'>3. Загрузите файл</p>
                        <FileUpload onFilesSelected={(files) => onFilesSelected(files)} fileName={fileName} setFileName={setFileName} />
                    </div>
                </div>
            </div>
            <div className='info__lastfile-wrapper'>
                <span className='info__lastfile-title'>Скачать последний загруженный файл</span>
                <div className='info__lastfile-button'>
                    <span>
                        Последняя загрузка: <br />
                        {formattedDateLastFile}
                    </span>
                    <a href={`https://api.kiratest.ru/${lastFile}`}><Button>Скачать <DownLoadIcon /></Button></a>
                </div>
            </div>
        </div>
    );
}


interface IProps {
    prevStep: () => void;
}

export const ExcelStepFooter: FC<IProps> = ({ prevStep }) => {
    return (
        <div className="modal__second-footer">
            <div className="modal__second-footer__back" onClick={prevStep}>
                <BackIcon />
                <span>Назад</span>
            </div>
        </div>
    );
};
