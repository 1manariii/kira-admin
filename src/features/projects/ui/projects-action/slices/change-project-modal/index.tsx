import ClosedDropdown from '../../../../../../entities/profile/profile-dropdown';
import { useGetProject, useProjectByIdActions } from '../../../../api';
import { FC, useEffect, useState } from 'react';
import { useAlertMessage } from '../../../../../../shared/hooks';
import { Modal } from '../../../../../../shared/ui/modal';

interface IProps {
	isOpen: boolean;
	setIsOpen: any;
	data: any;
}

export const ChangeProjectPopup: FC<IProps> = ({ isOpen, setIsOpen, data }) => {
	const { data: dataProject } = useGetProject(undefined, !isOpen);
	const { addAlertMessage } = useAlertMessage();
	const [projectsList, setProjectsList] = useState<any[]>();
	const [projectName, setProjectName] = useState('');
	const [selectedProject, setSelectedProject] = useState();
	const { updateProject } = useProjectByIdActions(data.id);

	const handlePopupClose = () => {
		setIsOpen(false);
	};

	const changeProjectName = (item: string) => {
		setProjectName(item);
	};

	useEffect(() => {
		getProjectsList(dataProject?.results);
	}, [dataProject]);

	const getProjectsList = async (dataList?: any[]) => {
		try {
			const parsedData = dataList
				?.map(i => {
					return {
						id: i.id,
						label: i.name
					};
				})
				.filter(item => item.label !== projectName);
			setProjectsList(parsedData);
		} catch (error) {
			console.log(error);
		}
	};

	useEffect(() => {
		if (data) {
			setProjectName(data.name);
		}
	}, [data]);

	const changeProject = async () => {
		try {
			const changeProjectData = () => {
				const name = projectName !== data.name ? { name: projectName } : {};
				if (selectedProject) {
					return {
						...name,
						parent_id: selectedProject
					};
				} else {
					return {
						...name
					};
				}
			};
			await updateProject.mutateAsync(changeProjectData());
			handlePopupClose();
		} catch (error: any) {
			addAlertMessage(error, 'error');
		}
	};

	return (
		<Modal
			title={'Редактировать проект'}
			isOpen={isOpen}
			onCloseClickDocument
			onClose={handlePopupClose}
			wrapperClassName={'modal-edit-project'}
		>
			<>
				<div className='projectchange-popup-form'>
					<input
						value={projectName}
						onChange={e => changeProjectName(e.target.value)}
						type='text'
						placeholder='Назовите папку'
						required
					/>
					<ClosedDropdown
						id={data.id}
						data={projectsList}
						parent_data={data.parent_id}
						handleSelectedItem={setSelectedProject}
					/>
				</div>
				<button onClick={changeProject} className='projectchange-popup-button'>
					Изменить
				</button>
			</>
		</Modal>
	);
};
