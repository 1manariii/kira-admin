import { useFeedStore } from '../../../../app/store';
import clsx from 'clsx';
import { PriceItem } from '../../../../entities/profile/price-item';
import EditPrice from '../../../../entities/statistics/edit-source';
import { useFeedActions, usePriceList, useTaskStatus } from '../../../feed/api';
import StatisticsWarning from '../statistics-warning';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useAlertMessage } from '../../../../shared/hooks';
import FeedService from '../../../../shared/services/feed.service';
import { TFeed } from '../../../../shared/services/types/feed.service';
import { CodeCopy } from '../../../../shared/ui/code-copy';
import { Button } from '../../../../shared/ui/form/button';
import { FormWrapper } from '../../../../shared/ui/form/form-wrapper';
import { InputFile } from '../../../../shared/ui/form/input-file';
import { copyToClipboard } from '../../../../shared/utils';

const defaultMethods = {
	xml: false,
	excel: false,
	api: false
};

const sourceExtension = ['xml', 'xls', 'xlsx'];

const DownloadMethod = () => {
	const method = useForm();
	const { onAddTaskId, taskId } = useFeedStore();
	const { addAlertMessage } = useAlertMessage();
	const [token, setToken] = useState<null | string>(null);

	const [connectSource, setConnectSource] = useState(defaultMethods);
	const [openMethod, setOpenMethod] = useState(defaultMethods);
	const [isModalVisible, setModalVisible] = useState(false);
	const [isModalEdit, setModalEdit] = useState(false);
	const [historyData, setHistoryData] = useState<TFeed.DataFile>();

	const { data: dataPriceList, error } = usePriceList();

	//@ts-ignore
	const isNotHaveCompany = error?.response?.status === 403;

	const { onUpdatePriceList } = useFeedActions();
	const { result, result2 } = useTaskStatus(taskId[0]);

	const onUploadPriceSource = async (type: TFeed.TypeFile) => {
		const fileData = method.getValues('file');
		const extension = fileData?.name?.split('.').at(-1);

		if (!sourceExtension.includes(extension)) {
			addAlertMessage(
				`Расширение файла может быть ${sourceExtension.join(',')}`,
				'error'
			);
		} else {
			try {
				const { data: response } = await onUpdatePriceList.mutateAsync({
					file: fileData,
					type
				});
				onAddTaskId(response.task_id);
				addAlertMessage('Прайс лист отправлен на проверку', 'info');
			} catch (error: any) {
				addAlertMessage(error, 'error');
			}
		}
	};

	const toggleMethod = (method: string) => {
		setConnectSource({ ...defaultMethods, [method]: true });
		setOpenMethod({ ...defaultMethods, [method]: true });
	};

	const onDeleteModal = (data: TFeed.DataFile) => {
		setHistoryData(data);
		setModalVisible(true);
	};

	const setTokenFetch = async () => {
		try {
			const { data: token } = await FeedService.getToken();
			setToken(token.token);
		} catch (error) {
			console.error(error);
		}
	};

	useEffect(() => {
		if (openMethod.api) {
			setTokenFetch();
		}
	}, [openMethod]);

	const onDeleteHistory = async () => {
		// try {
		// 	await uploadHistorySource.mutateAsync(historyData!.id!);
		// 	closeModal();
		// } catch (error: any) {
		// 	addAlertMessage(error, 'error');
		// }
	};

	const closeModal = () => {
		setModalVisible(false);
	};

	const openModalEdit = () => {
		setModalEdit(true);
	};

	const closeModalEdit = () => {
		setModalEdit(false);
	};

	const getExampleFile = () => {
		if (openMethod.api)
			return `https://kira.pw/media/feed/examples/feed_example.json`;
		if (openMethod.excel)
			return `https://kira.pw/media/feed/examples/feed_example.xlsx`;
		if (openMethod.xml)
			return `https://kira.pw/media/feed/examples/feed_example.xml`;
	};

	const onSendError = () => {
		addAlertMessage(
			'Компания/пользователь не является поставщиком/партнёром',
			'error'
		);
	};
	const copyToken = async () => {
		try {
			if (token) {
				await copyToClipboard(token);
				addAlertMessage('Токен скопирован в буфер обмена', 'info');
			} else {
				if (isNotHaveCompany) {
					onSendError();
				}
			}
		} catch (error) {
			console.error(error);
		}
	};

	return (
		<div className='download-method'>
			<div className='download-method__title'>
				<h3>Инструкция</h3>
				<ol>
					<li>Выберите удобный способ загрузки</li>
					<li>
						После загрузки прайс-листа список товаров появится в течение 6 часов
					</li>
					<li>
						Прайс лист не должен содержать картинки, гифки и другие форматы
						изображений
					</li>
					<li>
						Посмотрите пример{' '}
						<a download={true} target='_blank' href={getExampleFile()}>
							файла
						</a>{' '}
						для рассылки
					</li>
				</ol>
			</div>
			<div className='download-method__tabs'>
				<button
					className={clsx('btn', { active: openMethod.xml })}
					onClick={() => toggleMethod('xml')}
				>
					Загрузить XML
				</button>
				<button
					className={clsx('btn', { active: openMethod.excel })}
					onClick={() => toggleMethod('excel')}
				>
					Загрузить Excel
				</button>
				<button
					className={clsx('btn', { active: openMethod.api })}
					onClick={() => toggleMethod('api')}
				>
					Загрузка через API
				</button>
			</div>
			<div
				className={`download-method__block  ${openMethod.xml ? 'open' : ''}`}
			>
				<FormWrapper methods={method}>
					<div className='download-method__block_flex'>
						<InputFile
							control={method.control}
							name='file'
							maxWidth='370px'
							accept='.xml'
							onClickEvent={isNotHaveCompany ? onSendError : undefined}
						/>

						<Button
							maxW='370px'
							size='large'
							disabled={onUpdatePriceList.isPending}
							onClick={() => onUploadPriceSource('XML')}
						>
							Отправить на проверку
						</Button>
					</div>
				</FormWrapper>
				<p>
					Инструкция:{' '}
					<a
						href={`https://kira.pw/media/feed/examples/XML%20manual.pdf`}
						download={'Инструкция для XML'}
					>
						Скачать
					</a>
				</p>
			</div>
			<div
				className={`download-method__block  ${openMethod.excel ? 'open' : ''}`}
			>
				<FormWrapper methods={method}>
					<div className='download-method__block_flex'>
						<InputFile
							control={method.control}
							onClickEvent={isNotHaveCompany ? onSendError : undefined}
							name='file'
							maxWidth='370px'
							accept='.xls,.xlsx'
						/>

						<Button
							size='large'
							maxW='370px'
							disabled={onUpdatePriceList.isPending}
							onClick={() => onUploadPriceSource('XLS')}
						>
							Отправить на проверку
						</Button>
					</div>
				</FormWrapper>
				<p>
					Инструкция:{' '}
					<a
						href={`https://kira.pw/media/feed/examples/XLSX%20manual.pdf`}
						download={'Инструкция для XLSX'}
					>
						Скачать
					</a>
				</p>
			</div>
			<div
				className={`download-method__block  ${openMethod.api ? 'open' : ''}`}
			>
				<FormWrapper methods={method}>
					<div
						className={'download-method__block_token'}
						style={{ display: 'flex' }}
					>
						<CodeCopy label='Токен' text={token} onCopy={copyToken} />
					</div>

					<p>
						Инструкция:{' '}
						<a
							href={`https://kira.pw/media/feed/examples/API%20manual.pdf`}
							download={'Инструкция для API'}
						>
							Скачать
						</a>
					</p>
				</FormWrapper>
			</div>

			{result.data?.status === 'PENDING' && (
				<div>
					<div>Номер задачи: {result.data.task_id}</div>
					<div>Статус: Ожидайте</div>
				</div>
			)}
			<div className='source-list '>
				{dataPriceList?.files?.map(item => (
					<PriceItem
						key={item.updated_at}
						data={item}
						onClickEdit={() => {
							openModalEdit();
						}}
						onDeleteItem={onDeleteModal}
					/>
				))}
			</div>
			{/* <TechWarning
				method={connectSource}
				isOpen={isModalBlocked}
				onClose={() => setModalBlocked(false)}
			/> */}
			<StatisticsWarning
				isOpen={isModalVisible}
				isHistory
				onClose={closeModal}
				onDelete={onDeleteHistory}
			/>
			<EditPrice
				isOpen={isModalEdit}
				onClose={closeModalEdit}
				sourceData={{}}
			/>
		</div>
	);
};

export default DownloadMethod;
