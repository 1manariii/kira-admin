import { useQuery, useQueryClient } from '@tanstack/react-query';
import SupplierService from '../../../shared/services/supplier.service';
import { TSupplier } from '../../../shared/services/types';

export const useSupplierDetail = (slug?: string | number) => {
	const queryClient = useQueryClient();
	return useQuery({
		queryFn: () => SupplierService.getSupplierBySlug(slug),
		queryKey: ['get supplier', slug],
		select: ({ data }: {data: TSupplier.DataDetail}) => data,
		retry: 0
	});
};

export const useMySupplierDetail = () => {
	const queryClient = useQueryClient();
	return useQuery({
		queryFn: () => SupplierService.getMySupplier(),
		queryKey: ['get my supplier'],
		select: ({ data }) => data,
		retry: 0
	});
};



export const useMyPartnerDetail = () => {
	const queryClient = useQueryClient();
	return useQuery({
		queryFn: () => SupplierService.getMyPartner(),
		queryKey: ['get my partner'],
		select: ({ data }) => data,
		retry: 0
	});
};

