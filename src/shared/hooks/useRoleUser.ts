import { useGetCompany } from '../../features/company/api/useGetCompany'
import { tokenParse } from '../utils'

export const useRoleUser = () => {
	const { is_boss, user_id } = tokenParse()
	const { companyData } = useGetCompany()

	const isEmployee = !is_boss && companyData

	return { isOwnerCompany: !isEmployee }
}
