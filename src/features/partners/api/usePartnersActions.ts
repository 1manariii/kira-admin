import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { PartnerService, SupplierService } from '../../../shared/services';
import { TAgent } from '../../../shared/services/types';

export const usePartnersActions = (id?: number, enabled?: boolean) => {
	const queryClient = useQueryClient();

	const getPartnerInfo = useQuery({
		queryFn: () => PartnerService.getInfo(),
		queryKey: ['partner info'],
		retry: 0,
		enabled: !!enabled,
		select: ({ data }) => data
	});

	const onCreatePartner = useMutation({
		mutationFn: (data: TAgent.Create) => PartnerService.createPartner(data),
		mutationKey: ['become partner'],
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: [`partner info`] });
		}
	});

	const updatePartner = useMutation({
		mutationFn: (data: TAgent.Update) => PartnerService.updatePartner(data),
		mutationKey: ['update partner'],
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: [`partner info`] });
		}
	});

	//TODO устаревшие
	const addFilePartner = useMutation({
		mutationFn: (data: TAgent.PartnerFile) => PartnerService.addFile(data),
		mutationKey: ['add file partner']
	});

	const addLogo = useMutation({
		mutationFn: (data: File) => SupplierService.addLogo(data),
		mutationKey: ['add logo']
	});

	const sendRequestPartner = useMutation({
		mutationFn: (data: TAgent.RequestToPartnerParams) =>
			PartnerService.sendRequestPartners(data),
		mutationKey: ['add request partner'],
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: [`partner info`] });
		}
	});

	const addCommentRequest = useMutation({
		mutationFn: (data: TAgent.RequestToPartnerComment) =>
			PartnerService.addCommentRequest(data),
		mutationKey: ['add comment partner'],
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: [`request partners list`] });
		}
	});

	const updateInfoRequest = useMutation({
		mutationFn: (data: TAgent.RequestToPartnerUpdate) => {
			const { id, ...rest } = data;
			return PartnerService.updateInfoRequest(id!, rest);
		},
		mutationKey: ['updateInfoRequest'],
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: [`get request supplier`] });
			queryClient.invalidateQueries({ queryKey: [`request partners list`] });
		}
	});

	const deleteInfoRequest = useMutation({
		mutationFn: (id: number) => PartnerService.deleteInfoRequest(id),
		mutationKey: ['deleteInfoRequest'],
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: [`get request supplier`] });
		}
	});

	return {
		getPartnerInfo,
		onCreatePartner,
		addFilePartner,
		updatePartner,
		addLogo,
		sendRequestPartner,
		addCommentRequest,
		updateInfoRequest,
		deleteInfoRequest
	};
};
