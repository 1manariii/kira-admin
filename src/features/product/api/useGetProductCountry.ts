import { useQuery } from '@tanstack/react-query';
import { ProductService } from '../../../shared/services';
import { TProduct } from '../../../shared/services/types';

export const useGetProductCountry = (filter: TProduct.ProductFilter) => {
	const { country, countries_ids, ...restFilter } = filter;

	const manufactureList = useQuery({
		queryFn: () => ProductService.getProductCounty(restFilter),
		queryKey: ['get product country', filter],
		select: ({ data }) => data,
		enabled: !!filter.search,
		retry: 0
	});

	return { ...manufactureList, productCountry: manufactureList.data };
};
