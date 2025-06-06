import { keepPreviousData, useQuery, UseQueryResult } from '@tanstack/react-query';
import { useMemo } from 'react';
import { URL_SITE } from '../../../shared/constants/constants';
import { SupplierService } from '../../../shared/services';
import { TUtils } from '../../../shared/services/types';

import UtilsService from '../../../shared/services/utils.service';

export const useGetLanguages = () => {
	return useQuery({
		queryFn: () => UtilsService.getLanguages(),
		queryKey: ['get languages'],
		select: ({ data }) => data,
		refetchOnWindowFocus: 'always',
		refetchOnReconnect: 'always',
		placeholderData: keepPreviousData,
		staleTime: 1000 * 60 * 5, // Данные будут считаться свежими в течение 5 минут
		retry: 5
	});
};

export const useGetCurrencies = (isOptions?: boolean) => {
	return useQuery({
		queryFn: () => UtilsService.getCurrencies(),
		queryKey: ['get currencies'],
		refetchOnWindowFocus: 'always',
		refetchOnReconnect: 'always',
		placeholderData: keepPreviousData,
		staleTime: 1000 * 60 * 5, // Данные будут считаться свежими в течение 5 минут
		select: ({ data }) => data,
		retry: 5
	});
};

export const useGetCountries = () => {
	const res = useQuery({
		queryFn: () => UtilsService.getCountries(),
		queryKey: ['get counties'],
		select: ({ data }) => data,
		refetchOnWindowFocus: 'always',
		refetchOnReconnect: 'always',
		placeholderData: keepPreviousData,
		staleTime: 1000 * 60 * 5, // Данные будут считаться свежими в течение 5 минут
		retry: 5
	});

	const countriesOptions = useMemo(() => {
		return (
			res.data?.map(item => ({
				label: item.name,
				value: item.id,
				flag: URL_SITE + item.flag
			})) || []
		);
	}, [res.data]);

	return { ...res, countriesOptions };
};

export const useGetCities = (countryId?: string, isOnlyByCountry?: boolean) => {
	const { data } = useGetCountries();
	// Получаем данные из кеша по ключу

	const result = useQuery({
		queryFn: () => UtilsService.getCities(countryId),
		queryKey: ['get cities', countryId],
		select: ({ data }) => data,
		enabled: !isOnlyByCountry,
		refetchOnWindowFocus: 'always',
		refetchOnReconnect: 'always',
		placeholderData: keepPreviousData,
		staleTime: 1000 * 60 * 5 // Данные будут считаться свежими в течение 5 минут
	});

	const citiesOptions = useMemo(() => {
		return (
			result.data?.map(city => {
				const foundFlag = data?.find(k => k.id === city.country_id);

				return {
					label: city.name,
					value: city.id,
					flag: URL_SITE + foundFlag?.flag,

					extra: { countryId: city.country_id }
				};
			}) || []
		);
	}, [result.data, data]);

	return { ...result, citiesOptions };
};

// export const useGetCountriesRegion = (countries?: string[]) => {
// 	const data = useQuery({
// 		queryFn: () => UtilsService.getCountriesRegion(),
// 		// queryFn: () => SupplierService.getCountriesRegion(),
// 		queryKey: ['get counties region'],
// 		select: ({ data }) => {
// 			console.log(data)
// 			return data
// 		},
// 		refetchOnWindowFocus: 'always',
// 		refetchOnReconnect: 'always',
// 		placeholderData: keepPreviousData,
// 		staleTime: 1000 * 60 * 5, // Данные будут считаться свежими в течение 5 минут
// 		retry: 5
// 	});
// 	const regionGroup = (): TUtils.RegionGroup[] => {
// 		const res = Object.entries(data.data || {});
// 		const resList = res.map(v => ({
// 			name: v[0],
// 			items: v[1].filter(v => countries?.includes(v.id))
// 		}));
// 		if (!countries) return resList;
// 		const filterList = resList.filter(v => {
// 			const countriesIds = v.items.map(i => i.id);
// 			return countries?.find(c => countriesIds.includes(c));
// 		});
// 		return filterList;
// 	};

// 	const countryList = () => {
// 		const res = Object.values(data.data || {});
// 		const resList = res.reduce((acc, v) => {
// 			const itemsCountry = v.filter(i => countries?.includes(i.id));
// 			return [...acc, ...itemsCountry];
// 		}, []);

// 		return resList;
// 	};

// 	return { ...data, regionGroup: regionGroup(), countryList: countryList() };
// };


export const useGetCountriesRegion = (countries?: string[]) => {
  const data = useQuery<TUtils.RegionCounty, Error>({
    queryFn: async (): Promise<TUtils.RegionCounty> => {
      const response = await SupplierService.getCountriesRegion();
      if (Array.isArray(response.data)) {
        return response.data.reduce((acc: TUtils.RegionCounty, country) => {
          if (!country.region || !country.id || !country.name) return acc; // Проверка данных
          if (!acc[country.region]) acc[country.region] = [];
          acc[country.region].push(country);
          return acc;
        }, {});
      }
      return response.data || {}; // Защита от `undefined`
    },
    queryKey: ['get counties region', countries],
    refetchOnWindowFocus: 'always',
    refetchOnReconnect: 'always',
    placeholderData: keepPreviousData,
    staleTime: 1000 * 60 * 5,
    retry: 5
  });

  const regionGroup = useMemo(() => {
    if (!data.data || typeof data.data !== 'object') return [];

    // 1. Фильтрация стран по `countries` (если передан)
    const filteredRegions = Object.entries(data.data)
      .map(([regionName, countriesList]) => {
        const filteredItems = countries
          ? countriesList.filter(country => 
              country?.id && countries.includes(country.id)) // Проверка `country.id`
          : countriesList;
        return { name: regionName, items: filteredItems };
      })
      .filter(region => region.items.length > 0);

    return filteredRegions 
  
  }, [data.data, countries]);

  const countryList = useMemo(() => {
    return regionGroup.flatMap(group => group.items);
  }, [regionGroup]);

  return {
    ...data,
    regionGroup, // Отсортированные регионы и страны
    countryList, // Плоский список отсортированных стран
  };
};

export const useGetExchange = () => {
	return useQuery({
		queryFn: () => UtilsService.getCurrenciesExchange(),
		queryKey: ['get exchange'],
		refetchOnWindowFocus: 'always',
		refetchOnReconnect: 'always',
		placeholderData: keepPreviousData,
		staleTime: 1000 * 60 * 5, // Данные будут считаться свежими в течение 5 минут
		select: ({ data }) => data,
		retry: 5
	});
};

export const useGetDelivery = () => {
	return useQuery({
		queryFn: () => UtilsService.getDeliveryServices(),
		queryKey: ['get delivery'],
		refetchOnWindowFocus: 'always',
		refetchOnReconnect: 'always',
		placeholderData: keepPreviousData,
		staleTime: 1000 * 60 * 5, // Данные будут считаться свежими в течение 5 минут
		select: ({ data }) => data,
		retry: 5
	});
};
