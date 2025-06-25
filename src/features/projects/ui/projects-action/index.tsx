import { PickPartnerModal } from '../../../partners/ui';
import {
	useGetProjectInfo,
	useProjectByIdActions
} from '../../api';
import { useGetTariff } from '../../../tariff/api';
import fileDownload from 'js-file-download';
import { FC, useEffect, useState } from 'react';
import { Link } from 'react-router';
import { axiosInstance } from '../../../../shared/api';
import { useAlertMessage, useOutsideClick } from '../../../../shared/hooks';
import { TCompany, TProject } from '../../../../shared/services/types';
import './ProjectsAction.scss';
import { ChangeProjectPopup } from './slices';

interface IProps {
	project_data: TProject.DataMini;
	companyUsersData?: TCompany.EmployeesCompany[];
	onChangeIsEmptyParthers: () => void
}

const ProjectsAction: FC<IProps> = ({ project_data, companyUsersData, onChangeIsEmptyParthers }) => {
	const { addAlertMessage } = useAlertMessage();
	const { deleteProject, changeProjectOwner } = useProjectByIdActions(
		project_data.id
	);
	const [showActionsMenu, setShowActionsMenu] = useState(false);
	const [openProjectChange, setOpenProjectChange] = useState(false);
	const [showEmployeeMenu, setShowEmployeeMenu] = useState(false);
	const [openChoosePartner, setOpenChoosePartner] = useState(false);
	const [projectsProductsList, setProjectsProductsList] = useState<any[]>();
	const [id, setId] = useState<number>();
	const { data: dataProj } = useGetProjectInfo(id);

	const { data } = useGetTariff();
	const tarrifId = data?.tariff?.id;

	const { ref } = useOutsideClick(() => {
		setShowActionsMenu(false);
		setShowEmployeeMenu(false);
	});

	const handleProjectChange = () => {
		setOpenProjectChange(true);
	};

	const toggleActionsMenu = () => {
		setShowActionsMenu(!showActionsMenu);
	};

	const toggleEmployeesMenu = () => {
		setShowEmployeeMenu(!showEmployeeMenu);
	};

	const closeActionsMenu = () => {
		setShowActionsMenu(false);
	};

	const pickPartnersMenu = () => {
		if(project_data.total_product_count > 0) {
			setId(project_data.id);
			setOpenChoosePartner(true);
		} else {
			addAlertMessage('В папке нет товаров', 'success');
		}
	};

	const closeEmployeesMenu = () => {
		setTimeout(() => {
			setShowEmployeeMenu(false);
		}, 0);
	};

	const onDeleteProject = async () => {
		try {
			await deleteProject.mutateAsync();
		} catch (error) {
			console.log(error);
		}
	};

	const passProject = async (id: number) => {
		try {
			await changeProjectOwner.mutateAsync(id);
			addAlertMessage('Папка успешно передана', 'success');
		} catch (error: any) {
			addAlertMessage(error, 'error');
		}
	};
	const readBlobAsText = async (blob: Blob): Promise<string> => {
		return new Promise((resolve, reject) => {
			const reader = new FileReader();

			// Обработчик события onload
			reader.onload = event => {
				resolve(event.target?.result as string);
			};

			// Обработчик события onerror
			reader.onerror = () => {
				reject(new Error('Ошибка при чтении Blob'));
			};

			// Читаем Blob как текст
			reader.readAsText(blob);
		});
	};

	const getExcelFile = async () => {
		try {
			await axiosInstance
				.get(`/project/${project_data.id}/generate/excel`, {
					responseType: 'blob'
				})
				.then(response => {
					fileDownload(response.data, `${project_data.name}.xlsx`);
				});
		} catch (error: any) {
			addAlertMessage(error, 'error');
		}
	};

	const getProjectsProducts = async () => {
		if (!dataProj) return;

		try {
			//@ts-ignore
			const childrenProducts = dataProj?.child_projects?.reduce((acc, item) => {
				return [...acc, ...item.products];
			}, []);

			console.log(dataProj);

			//@ts-ignore
			setProjectsProductsList([
				//@ts-ignore
				...(dataProj.products || dataProj.project_products),
				...childrenProducts
			]);
		} catch (error) {
			console.log(error);
		}
	};
	useEffect(() => {
		getProjectsProducts();
	}, [dataProj]);

	return (
		<>
			<div className='product-row' ref={ref}>
				<button className='action-button' onClick={toggleActionsMenu}>
					Действие
				</button>
				{showActionsMenu && (
					<div className='action-menu'>
						<button onClick={closeActionsMenu}>&#10006;</button>
						<button onClick={onDeleteProject}>Удалить</button>
						<button onClick={handleProjectChange}>Редактировать</button>
						<button onClick={toggleEmployeesMenu}>Сотрудники</button>
						{/* //TODO временно скрыт */}
						<button onClick={pickPartnersMenu}>Подобрать агента</button>
						<button onClick={getExcelFile}>Скачать в EXL</button>

						{showEmployeeMenu && (
							<div className='employee-menu'>
								<button onClick={closeEmployeesMenu}>&#10006;</button>
								{![2, 4].includes(tarrifId!) ? (
									<div className='employee-empty'>
										Необходимо приобрести
										<br />
										<Link to={'/account/tariffs/'}> подходящий тариф</Link>
									</div>
								) : companyUsersData?.length ? (
									companyUsersData.map(i => {
										return (
											<button key={i.id} onClick={() => passProject(i.id!)}>
												{i.last_name + ' ' + i.first_name + ' '}
											</button>
										);
									})
								) : (
									<div className='employee-empty'>
										<p>У вас нет сотрудников.</p>
										<Link to={'/account/employees/'}>Добавить сотрудников</Link>
									</div>
								)}
							</div>
						)}
					</div>
				)}
			</div>
			<ChangeProjectPopup
				isOpen={openProjectChange}
				setIsOpen={setOpenProjectChange}
				data={project_data}
			/>

			<PickPartnerModal
				isOpen={openChoosePartner}
				data={dataProj}
				onClose={() => {
					setOpenChoosePartner(false);
				}}
			/>
		</>
	);
};

export default ProjectsAction;
