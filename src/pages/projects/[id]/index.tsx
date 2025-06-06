import { Layout } from '../../../shared/ui/layout'
import React, { FC } from 'react'
import ProjectPage from '../../../widgets/projects/[id]'

interface IProps {
	id: string
}

const ProjectsDetail:FC<IProps> = ({id}) => {
	
	return (
		<Layout>
			<ProjectPage id={id} />
		</Layout>
	)
}

export default ProjectsDetail
