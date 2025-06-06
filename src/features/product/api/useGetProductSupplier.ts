import { useQuery } from '@tanstack/react-query';
import { ProductService } from '../../../shared/services';
import { TProduct } from '../../../shared/services/types';

export const useGetProductSupplier = (filter: TProduct.ProductFilter) => {
	const { country, countries_ids, supplier_type, ...restFilter } = filter;

	const response = useQuery({
		queryFn: () => ProductService.getProductSuppliers(restFilter),
		queryKey: ['get product supplier', filter],
		select: ({ data }) => data,
		enabled: !!filter.search,
		retry: 0
	});

	return { ...response, productSupplier: response.data };
};
