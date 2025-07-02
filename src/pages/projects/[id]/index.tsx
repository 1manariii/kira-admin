import Layout from 'shared/ui/layout'
import { FC, lazy } from 'react'

interface IProps {
	id: string
}

const ProjectPageLazy = lazy(()=>import('widgets/projects/[id]/index'))

const ProjectsDetail:FC<IProps> = ({id}) => {
	
	return (
		<Layout>
			<ProjectPageLazy id={id} />
		</Layout>
	)
}

export default ProjectsDetail
