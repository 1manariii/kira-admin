import { CardSuppliers } from '../../entities/suppliers/card-suppliers';
import { FilterDropdown } from '../../entities/suppliers/filter-dropdown';

import { ButtonUp } from '../../features/button-up';
import { useCompanyTypes } from '../../features/company/api/useCompanyTypes';
import { useManufactureList } from '../../features/product/api';
import { useSupplierList } from '../../features/suppliers/api';
import { useGetTariff } from '../../features/tariff/api';
import 'rc-slider/assets/index.css';
import 'rc-tooltip/assets/bootstrap.css';
import React, { FC, useCallback, useEffect, useMemo, useState } from 'react';
import { ScrollRestoration, useNavigate } from 'react-router';
import { useQueryUrlHelper } from '../../shared/hooks';
import { TCommon } from '../../shared/services/types';
import { Accordion } from '../../shared/ui/accordion';
import { DownloadMore } from '../../shared/ui/form/download-more';
import { Loader } from '../../shared/ui/loader';
import { CurrencyBlock } from '../currency-block';
import './Suppliers.scss';
import { useGetCountriesRegion } from '../../features/utils/api';
import { SortIcon } from 'assets/search-bar-icons/SortIcon';
import { SearchIcon } from 'assets/search-bar-icons/SearchIcon';
import Layout from 'root';
import { Slider } from '@mui/material';

const defaultFilter = {
  page_size: 30,
  types: undefined,
  country_ids: undefined,
  manufacturers_ids: undefined,
  search: undefined,
  min_rating: undefined,
  max_rating: undefined
};

interface IProps {
  isPartner?: boolean;
}

const Suppliers: FC<IProps> = ({ isPartner }) => {
  const { objectToQueryString, queryStringToObject } = useQueryUrlHelper();
  const { data: dataTariff } = useGetTariff();
  const urlQuery = queryStringToObject('', [
    'types',
    'country_ids',
    'manufacturers_ids',
    'search',
    'min_rating',
    'max_rating'
  ]);
  const navigate = useNavigate();

  const [filter, setFilter] = useState<any>(() => ({
    ...defaultFilter,
    ...urlQuery,
    min_rating: urlQuery.min_rating ? Number(urlQuery.min_rating) : undefined,
    max_rating: urlQuery.max_rating ? Number(urlQuery.max_rating) : undefined
  }));
  const [stagedFilter, setStagedFilter] = useState<any>(() => ({
    ...defaultFilter,
    ...urlQuery,
    min_rating: urlQuery.min_rating ? Number(urlQuery.min_rating) : undefined,
    max_rating: urlQuery.max_rating ? Number(urlQuery.max_rating) : undefined
  }));

  const [searchValue, setSearchValue] = useState(urlQuery?.search || '');
  const [viewToggle, setViewToggle] = useState<'line' | 'grid'>('grid');
  const [openSidebar, setOpenSidebar] = useState(false);

  const { data: manufactureList } = useManufactureList();
  const { data } = useGetCountriesRegion();
  const { companyTypesData } = useCompanyTypes();

  const manufactureListOptions = useMemo(() => {
    return manufactureList?.map(item => ({ id: item.id, name: item.name }));
  }, [manufactureList]);

  const countries = useMemo(() => {
    const res = Object.entries(data || {});
    return res.reduce((acc: any, item) => {
      const country = item[1];
      return [...acc, ...country];
    }, []);
  }, [data]);

  const companyListOptions = useMemo(() => {
    const result = companyTypesData?.map(item => ({
      id: item.key,
      name: item.name
    }));
    if (!isPartner) {
      return result?.filter(v => v.id !== 'AGENT');
    }
    return result;
  }, [companyTypesData, isPartner]);

  const {
    supplierData,
    data: dataAllSupplier,
    fetchNextPage,
    isFetching,
    isLoading
  } = useSupplierList({
    ...filter,
    ...(isPartner ? { types: 'AGENT' } : {})
  });

  const handleStagedFilterChange = useCallback((name: string, value: any) => {
    setStagedFilter((prev: any) => {
      if (['types', 'country_ids', 'manufacturers_ids'].includes(name)) {
        const currentValues = prev[name] || [];
        const valueExists = currentValues.includes(value);
        let updatedValues;

        if (valueExists) {
          updatedValues = currentValues.filter((v: any) => v !== value);
        } else {
          updatedValues = [...currentValues, value];
        }

        return {
          ...prev,
          [name]: updatedValues.length ? updatedValues : undefined
        };
      }
      else if (name === 'rating_range') {
        return {
          ...prev,
          min_rating: value[0],
          max_rating: value[1]
        };
      }
      else {
        return {
          ...prev,
          [name]: value
        };
      }
    });
  }, []);

  const resetFilter = useCallback(() => {
    const resetState = { ...defaultFilter };
    setStagedFilter(resetState);
    setFilter(resetState);
    setSearchValue('');
    navigate(``);
    if (openSidebar) {
      setOpenSidebar(false);
    }
  }, [navigate, openSidebar]);

  const toggleSidebar = useCallback(() => {
    setOpenSidebar(prev => !prev);
  }, []);

  const onSearchSuppliers = useCallback(() => {
    const filtersToApply = {
      ...stagedFilter,
      page_size: defaultFilter.page_size,
      search: typeof searchValue === 'string' ? searchValue.trim() : searchValue || undefined
    };

    // Проверяем что все массивы фильтров валидны
    Object.keys(filtersToApply).forEach(key => {
      if (Array.isArray(filtersToApply[key]) && filtersToApply[key].length === 0) {
        filtersToApply[key] = undefined;
      }
    });

    setFilter(filtersToApply);

    const { page_size, ...rest } = filtersToApply;
    const queryParams: Record<string, any> = {};
    for (const key in rest) {
      if (rest[key] !== undefined && rest[key] !== null && (!Array.isArray(rest[key]) || rest[key].length > 0)) {
        queryParams[key] = rest[key];
      }
    }
    const newQueryString = objectToQueryString(queryParams);
    navigate(`?${newQueryString}`);

    setOpenSidebar(false);
  }, [stagedFilter, searchValue, navigate, objectToQueryString]);

  const toggleViewListLine = (isLine?: boolean) => {
    setViewToggle(isLine ? 'line' : 'grid');
  };

  const getInitialDropdownValue = useCallback((key: string, list?: TCommon.TOptionOther[]) => {
    const queryValue = urlQuery?.[key];
    if (!queryValue) return [];

    const queryArray = Array.isArray(queryValue) ? queryValue : [queryValue];

    return list?.filter(item => (queryArray || []).includes(String(item.id))) || [];
  }, [urlQuery]);

  const initialSliderValue = useMemo(() => [
    urlQuery?.min_rating ? Number(urlQuery.min_rating) : 0,
    urlQuery?.max_rating ? Number(urlQuery.max_rating) : 5
  ], [urlQuery?.min_rating, urlQuery?.max_rating]);
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    setIsMobile(() => window.innerWidth < 786)
  }, [])
  return (
    <div className='suppliers'>
      <div className='container '>
        <div className='container row'>
          <CurrencyBlock />
        </div>
        <div className={`product-searchbar`}>
          <form
            onSubmit={e => {
              e.preventDefault();
              onSearchSuppliers();
            }}
          >
            <div className='product-searchbar-block'>
              <input
                type='text'
                value={searchValue}
                placeholder={
                  isPartner
                    ? 'Введите название агента'
                    : 'Введите название поставщика'
                }
                onChange={e => setSearchValue(e.target.value)}
              />
            </div>
            <div className='product-searchbar-buttons'>
              <button
                type="submit"
                className='product-searchbar-button'
              >
                <SearchIcon />
                {isMobile && (
                  <>Поиск</>
                )}
              </button>
              <button
                type='button'
                className='product-searchbar-button button-filter-mob'
                onClick={toggleSidebar}
              >
                <SortIcon />
              </button>
            </div>
          </form>
        </div>
        <div className='suppliers-list-view'>
          <div className={`view-toggle ${viewToggle}`}>
            <button
              type='button'
              className={`${viewToggle === 'grid' ? 'active' : ''}`}
              onClick={() => toggleViewListLine()}
            >
              <svg
                width='23'
                height='23'
                viewBox='0 0 23 23'
                fill='none'
                xmlns='http://www.w3.org/2000/svg'
              >
                <g opacity='0.4'>
                  <path
                    d='M1.91602 6.22949C1.91602 4.19656 1.91602 3.18009 2.54757 2.54854C3.17912 1.91699 4.19558 1.91699 6.22852 1.91699C8.26145 1.91699 9.27791 1.91699 9.90946 2.54854C10.541 3.18009 10.541 4.19656 10.541 6.22949C10.541 8.26242 10.541 9.27889 9.90946 9.91044C9.27791 10.542 8.26145 10.542 6.22852 10.542C4.19558 10.542 3.17912 10.542 2.54757 9.91044C1.91602 9.27889 1.91602 8.26242 1.91602 6.22949Z'
                    fill='#1E2321'
                  />
                  <path
                    d='M12.459 16.7705C12.459 14.7376 12.459 13.7211 13.0905 13.0896C13.7221 12.458 14.7386 12.458 16.7715 12.458C18.8044 12.458 19.8209 12.458 20.4524 13.0896C21.084 13.7211 21.084 14.7376 21.084 16.7705C21.084 18.8034 21.084 19.8199 20.4524 20.4515C19.8209 21.083 18.8044 21.083 16.7715 21.083C14.7386 21.083 13.7221 21.083 13.0905 20.4515C12.459 19.8199 12.459 18.8034 12.459 16.7705Z'
                    fill='#1E2321'
                  />
                  <path
                    d='M1.91602 16.7705C1.91602 14.7376 1.91602 13.7211 2.54757 13.0896C3.17912 12.458 4.19558 12.458 6.22852 12.458C8.26145 12.458 9.27791 12.458 9.90946 13.0896C10.541 13.7211 10.541 14.7376 10.541 16.7705C10.541 18.8034 10.541 19.8199 9.90946 20.4515C9.27791 21.083 8.26145 21.083 6.22852 21.083C4.19558 21.083 3.17912 21.083 2.54757 20.4515C1.91602 19.8199 1.91602 18.8034 1.91602 16.7705Z'
                    fill='#1E2321'
                  />
                  <path
                    d='M12.459 6.22949C12.459 4.19656 12.459 3.18009 13.0905 2.54854C13.7221 1.91699 14.7386 1.91699 16.7715 1.91699C18.8044 1.91699 19.8209 1.91699 20.4524 2.54854C21.084 3.18009 21.084 4.19656 21.084 6.22949C21.084 8.26242 21.084 9.27889 20.4524 9.91044C19.8209 10.542 18.8044 10.542 16.7715 10.542C14.7386 10.542 13.7221 10.542 13.0905 9.91044C12.459 9.27889 12.459 8.26242 12.459 6.22949Z'
                    fill='#1E2321'
                  />
                </g>
              </svg>
            </button>
            <button
              type='button'
              className={`${viewToggle === 'line' ? 'active' : ''}`}
              onClick={() => toggleViewListLine(true)}
            >
              <svg
                width='23'
                height='23'
                viewBox='0 0 23 23'
                fill='none'
                xmlns='http://www.w3.org/2000/svg'
              >
                <g opacity='0.4'>
                  <path
                    d='M2.62891 4.27168C2.62891 3.18745 2.62891 2.64533 3.97622 2.30851C5.32352 1.97168 7.49199 1.97168 11.8289 1.97168C16.1658 1.97168 18.3343 1.97168 19.6816 2.30851C21.0289 2.64533 21.0289 3.18745 21.0289 4.27168C21.0289 5.35591 21.0289 5.89803 19.6816 6.23485C18.3343 6.57168 16.1658 6.57168 11.8289 6.57168C7.49199 6.57168 5.32352 6.57168 3.97622 6.23485C2.62891 5.89803 2.62891 5.35591 2.62891 4.27168Z'
                    fill='#1E2321'
                  />
                  <path
                    d='M2.62891 11.5002C2.62891 10.416 2.62891 9.87385 3.97622 9.53702C5.32352 9.2002 7.49198 9.2002 11.8289 9.2002C16.1658 9.2002 18.3343 9.2002 19.6816 9.53702C21.0289 9.87385 21.0289 10.416 21.0289 11.5002C21.0289 12.5844 21.0289 13.1265 19.6816 13.4634C18.3343 13.8002 16.1658 13.8002 11.8289 13.8002C7.49198 13.8002 5.32352 13.8002 3.97622 13.4634C2.62891 13.1265 2.62891 12.5844 2.62891 11.5002Z'
                    fill='#1E2321'
                  />
                  <path
                    d='M2.62891 18.7287C2.62891 17.6445 2.62891 17.1024 3.97622 16.7655C5.32352 16.4287 7.49198 16.4287 11.8289 16.4287C16.1658 16.4287 18.3343 16.4287 19.6816 16.7655C21.0289 17.1024 21.0289 17.6445 21.0289 18.7287C21.0289 19.8129 21.0289 20.3551 19.6816 20.6919C18.3343 21.0287 16.1658 21.0287 11.8289 21.0287C7.49198 21.0287 5.32352 21.0287 3.97622 20.6919C2.62891 20.3551 2.62891 19.8129 2.62891 18.7287Z'
                    fill='#1E2321'
                  />
                </g>
              </svg>
            </button>
          </div>
        </div>
        <div className='suppliers__row'>
          <div
            onClick={toggleSidebar}
            className={`overlay ${openSidebar ? 'open' : ''}`}
            aria-hidden='true'
          />
          <div className={`suppliers-filter ${openSidebar ? 'open' : ''}`}>
            <div className='suppliers-filter__header'>
              Фильтр
              <svg onClick={toggleSidebar} width='32' height='32' viewBox='0 0 32 32' fill='none' xmlns='http://www.w3.org/2000/svg' style={{ cursor: 'pointer' }}>
                <path d='M19.75 12.25L12.25 19.75M12.25 12.25L19.7499 19.75' stroke='white' strokeWidth='1.5' strokeLinecap='round' />
                <path d='M31 16C31 23.0711 31 26.6066 28.8033 28.8033C26.6066 31 23.0711 31 16 31C8.92893 31 5.3934 31 3.1967 28.8033C1 26.6066 1 23.0711 1 16C1 8.92893 1 5.3934 3.1967 3.1967C5.3934 1 8.92893 1 16 1C23.0711 1 26.6066 1 28.8033 3.1967C30.2639 4.65731 30.7533 6.70983 30.9173 10' stroke='white' strokeWidth='1.5' strokeLinecap='round' />
              </svg>
            </div>

            <div className='suppliers-filter__body'>
              {!isPartner && (
                <Accordion title='Тип компании'>
                  <FilterDropdown
                    options={companyListOptions || []}
                    defaultValue={getInitialDropdownValue('types', companyListOptions)}
                    onSelect={data => handleStagedFilterChange('types', data.id)}
                  />
                </Accordion>
              )}

              <Accordion title='По странам'>
                <FilterDropdown
                  isSearch
                  countries={data}
                  defaultValue={getInitialDropdownValue('country_ids', countries)}
                  onSelect={data => handleStagedFilterChange('country_ids', data.id)}
                />
              </Accordion>

              <Accordion title='Производитель'>
                <FilterDropdown
                  isSearch
                  options={manufactureListOptions || []}
                  defaultValue={getInitialDropdownValue(
                    'manufacturers_ids',
                    manufactureListOptions
                  )}
                  onSelect={data =>
                    handleStagedFilterChange('manufacturers_ids', data.id)
                  }
                />
              </Accordion>

              <Accordion title='Рейтинг'>
                <div className={'slider-rating'}>
                  <Slider
                    aria-label='Рейтинг поставщика'
                    defaultValue={initialSliderValue}
                    value={[
                      stagedFilter.min_rating !== undefined ? stagedFilter.min_rating : 0,
                      stagedFilter.max_rating !== undefined ? stagedFilter.max_rating : 5
                    ]}
                    min={0}
                    className='slider'
                    getAriaValueText={(value) => `${value} звезд`}
                    step={1}
                    max={5}
                    onChange={(_, value) => {
                      const [min, max] = value as number[];
                      handleStagedFilterChange('min_rating', min);
                      handleStagedFilterChange('max_rating', max);
                    }}
                    marks={[
                      {
                        value: 0,
                        label: (
                          <div className='mark-item'><span>0</span> <svg width='25' height='23' viewBox='0 0 25 23' fill='none' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><path d='M12.5 3.68429L14.5832 8.35773L14.9354 9.14793L15.7958 9.23874L20.8842 9.77579L17.0833 13.2012L16.4406 13.7804L16.6201 14.6267L17.6817 19.6321L13.2494 17.0756L12.5 16.6434L11.7506 17.0756L7.31825 19.6321L8.3799 14.6267L8.55941 13.7804L7.91672 13.2012L4.11576 9.77579L9.2042 9.23874L10.0646 9.14793L10.4168 8.35773L12.5 3.68429Z' fill={''} stroke='#F1C644' strokeWidth='3' /></svg></div>
                        )
                      },
                      {
                        value: 5,
                        label: (
                          <div className='mark-item'><span>5</span> <svg width='25' height='23' viewBox='0 0 25 23' fill='none' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><path d='M12.5 3.68429L14.5832 8.35773L14.9354 9.14793L15.7958 9.23874L20.8842 9.77579L17.0833 13.2012L16.4406 13.7804L16.6201 14.6267L17.6817 19.6321L13.2494 17.0756L12.5 16.6434L11.7506 17.0756L7.31825 19.6321L8.3799 14.6267L8.55941 13.7804L7.91672 13.2012L4.11576 9.77579L9.2042 9.23874L10.0646 9.14793L10.4168 8.35773L12.5 3.68429Z' fill={'#F1C644'} stroke='#F1C644' strokeWidth='3' /></svg></div>
                        )
                      }
                    ]}
                    valueLabelDisplay='auto'
                  />
                </div>
              </Accordion>

              <div className="filter-buttons">
                <button type="button" className='btn apply-filter' onClick={onSearchSuppliers}>
                  Применить
                </button>
                <button type="button" className='btn rest-filter' onClick={resetFilter}>
                  Очистить
                </button>
              </div>
            </div>
          </div>

          <div className='suppliers-list-block'>
            {!isFetching &&
              !isLoading &&
              !dataAllSupplier?.pages?.[0]?.count && (
                <p className='emptyproducts-message'>
                  {isPartner ? 'Агенты не найдены' : 'Поставщики не найдены'}
                </p>
              )}

            {isLoading && <Loader isAbsolute isMini />}

            <div
              className={`${viewToggle === 'line'
                ? 'suppliers-list-line'
                : 'suppliers-list-grid'
                }`}
            >
              {!!dataAllSupplier?.pages?.[0]?.count &&
                supplierData.results?.map(item => (
                  <CardSuppliers
                    key={item.id}
                    data={item}
                    tariff={dataTariff?.tariff?.name}
                    countries={countries}
                    companyTypesData={companyTypesData}
                  />
                ))}
            </div>

            <div style={{ position: 'relative', minHeight: isFetching ? '50px' : '0' }}>
              {isFetching && !isLoading && <Loader isAbsolute isMini />}
            </div>

            {(supplierData.results?.length || 0) <
              (dataAllSupplier?.pages?.[0]?.count || 0) && (
                <DownloadMore
                  disabled={isFetching}
                  onClick={() => fetchNextPage()}
                />
              )}
          </div>
        </div>
      </div>
      <ButtonUp />
    </div>
  );
};

export default Suppliers;