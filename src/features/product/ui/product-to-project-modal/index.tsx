import { FolderIcon } from '../../../../assets/ProductsIcon';
import clsx from 'clsx';
import { FoldersProjectSelect } from '../../../../entities/folder-project-select';
import { useGetProject, useProjectsActions } from '../../../projects/api';
import { FC, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';
import { useAlertMessage } from '../../../../shared/hooks';
import { TProduct, TProject } from '../../../../shared/services/types';
import { FormWrapper } from '../../../../shared/ui/form/form-wrapper';
import { Input } from '../../../../shared/ui/form/input';
import { Modal } from '../../../../shared/ui/modal';

interface IProps {
	dataProduct?: TProduct.Data;
	isBlur?: boolean;
}
export const ProductToProjectPopup: FC<IProps> = ({ dataProduct, isBlur }) => {
	const navigate = useNavigate();
	const methods = useForm({
		defaultValues: {
			count: 1,
			name: ''
		}
	});
	const { addAlertMessage } = useAlertMessage();
	const [open, setOpen] = useState(false);
	const { addProductProject, createProject } = useProjectsActions();
	const { data, isError, error } = useGetProject();
	const [createProjects, setCreateProjects] = useState(false);
	const [projectData, setProjectData] = useState<TProject.ProjectResponse>();
	const [idFolder, setIdFolder] = useState<number | null>(null);

	useEffect(() => {
		if (open) {
			methods.setValue('count', 1);
		}
	}, [open]);

	const createNAdd = async () => {
		const nameProject = methods.getValues('name');
		try {
			const { data } = await createProject.mutateAsync({
				name: nameProject
			});
			productToProject(data.id);
		} catch (error: any) {
			addAlertMessage(error, 'error');
		}
	};

	const toggleCreateProjects = () => {
		setCreateProjects(!createProjects);
	};

	const togglePopup = () => {
		if (isBlur) return navigate('/account/tariffs');
		setOpen(!open);
	};

	const handlePopupClose = () => {
		setOpen(false);
		setIdFolder(null);
		setCreateProjects(false);
	};

	const getFolderProjects = async () => {
		if (isError) return;
		setProjectData(data);
	};

	const productToProject = async (id?: number) => {
		//TODO
		const productId = dataProduct?.id;
		const idProduct = id || idFolder;
		if (!idProduct) return null;
		const count = methods.getValues('count');

		try {
			await addProductProject.mutateAsync({
				data: {
					count,
					product_supplier_id: productId!
				},
				id: idProduct
			});
			handlePopupClose();
			addAlertMessage('Продукт добавлен в папку', 'success');
		} catch (error: any) {
			addAlertMessage(error, 'error');
		}
	};

	useEffect(() => {
		if (open) getFolderProjects();
	}, [open, data]);

	return (
		<>
			<td
				onClick={togglePopup}
				className={clsx('tolist-col manufacturer-col', 'tolist-button ')}
				aria-label='В список'
			>
				<>
					{isBlur ? (
						<div className='blur'>
							<p>{'Приобретите подписку'}</p>
						</div>
					) : (
						<p>{'Добавить'}</p>
					)}
				</>
			</td>
			<Modal
				isOpen={open}
				onClose={handlePopupClose}
				title='Добавить в проект'
				maxWidth={700}
				titleDesc='	Выберите проект или создайте новый, чтобы добавить товар в
								список'
			>
				<div>
					<div className='producttoproject-popup-body'>
						<div className='producttoproject-popup-body__row'>
							{createProjects ? (
								<>
									<FormWrapper methods={methods}>
										<Input
											className='input-name'
											noMargin
											control={methods.control}
											name='name'
											label='Назовите новый проект'
										/>
									</FormWrapper>
								</>
							) : (
								<FoldersProjectSelect
									projectData={projectData?.results}
									productToProject={setIdFolder}
								/>
							)}
							<FormWrapper methods={methods}>
								<Input
									noMargin
									control={methods.control}
									name='count'
									type='number'
									label='Количество'
								/>
							</FormWrapper>

							{/* @ts-ignore */}
							{dataProduct && dataProduct?.user_projects?.includes(idFolder) ? (
								<button
									style={{
										background: '#20BF55',
										border: 'none',
										cursor: 'default'
									}}
									disabled
								>
									<p>Добавлено</p>
									<FolderIcon color={'white'} height={'22'} width={'21'} />
								</button>
							) : idFolder ? (
								<button onClick={() => productToProject()}>
									<p>Добавить</p>
									<FolderIcon color={'white'} height={'22'} width={'21'} />
								</button>
							) : createProjects ? (
								<button onClick={createNAdd}>
									<p>Создать</p>
									<FolderIcon color={'white'} height={'22'} width={'21'} />
								</button>
							) : (
								<button onClick={toggleCreateProjects}>
									<p>Создать</p>
									<FolderIcon color={'white'} height={'22'} width={'21'} />
								</button>
							)}
						</div>
					</div>
				</div>
			</Modal>
		</>
	);
};
