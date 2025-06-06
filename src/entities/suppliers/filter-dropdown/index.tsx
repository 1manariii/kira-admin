import clsx from 'clsx';
import { ChangeEvent, FC, useEffect, useState, useMemo } from 'react';
import { TCommon, TUtils } from '../../../shared/services/types';
import { GroupBlock } from './slices';

import styles from './styles.module.scss';

interface IProps {
  place?: string;
  defaultValue?: TCommon.TOptionOther[] | TUtils.DataCountry[];
  isSearch?: boolean;
  options?: TCommon.TOptionOther[];
  countries?: TUtils.RegionCounty;
  onSelect: (data: TCommon.TOptionOther | TUtils.DataCountry) => void;
  isClear?: boolean;
  isRadio?: boolean;
  classNameWrapper?: string;
}

export const FilterDropdown: FC<IProps> = ({
  place,
  options = [],
  onSelect,
  countries,
  defaultValue = [],
  isSearch,
  isRadio,
  classNameWrapper
}) => {
  const [manufacturesList, setManufacturesList] = useState<TCommon.TOptionOther[]>(options);
  const [fullManufacturers, setFullManufacturers] = useState(false);
  const [search, setSearch] = useState('');
  const [currentValue, setCurrentValue] = useState<(TCommon.TOptionOther | TUtils.DataCountry)[]>(defaultValue || []);

  // Фильтрация для стран
  const filteredCountries = useMemo(() => {
    if (!countries) return [];

    const entries = Object.entries(countries);

    if (!search.trim()) return entries;

    const searchTerm = search.toLowerCase();

    return entries
      .map(([continent, countries]) => {
        const filtered = countries.filter(country =>
          country.name.toLowerCase().includes(searchTerm) ||
          country.english_name.toLowerCase().includes(searchTerm)
        );
        return [continent, filtered] as [string, TUtils.DataCountry[]];
      })
      .filter(([_, countries]) => countries.length > 0);
  }, [countries, search]);

  // Фильтрация для других опций (производителей и т.д.)
  const filteredOptions = useMemo(() => {
    if (!search.trim()) return options;

    const searchTerm = search.toLowerCase();
    return options.filter(item =>
      item.name.toLowerCase().includes(searchTerm)
    );
  }, [options, search]);

  useEffect(() => {
    setCurrentValue(defaultValue);
  }, [defaultValue?.map(item => item.id).join()]);

  const onChangeSelect = (item: TCommon.TOptionOther | TUtils.DataCountry) => {
    if (isRadio) {
      setCurrentValue([item]);
      onSelect?.(item);
    } else {
      const currentValues = currentValue.some(v => v.id === item.id)
        ? currentValue.filter(v => v.id !== item.id)
        : [...currentValue, item];
      setCurrentValue(currentValues);
      onSelect?.(item);
    }
  };

  const onSearch = (e: ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  };

  useEffect(() => {
    setManufacturesList(filteredOptions);
  }, [filteredOptions]);

  if (!filteredCountries.length && !options.length) {
    return <div className={clsx(styles.wrapper)}>Нет данных для отображения</div>;
  }

  // Рендер для обычных опций (не стран)
  if (!countries) {
    return (
      <div className={clsx('open', styles.wrapper, classNameWrapper)}>
        {isSearch && (
          <div className='suppliers-filter-item__search'>
            <input
              placeholder='Поиск'
              value={search}
              onChange={onSearch}
            />
            <button type='submit'>
              <svg
                xmlns='http://www.w3.org/2000/svg'
                width='19'
                height='19'
                viewBox='0 0 19 19'
                fill='none'
              >
                <path
                  d='M16.625 16.625L11.875 11.875M2.375 7.91667C2.375 8.64441 2.375 9.36503 2.79683 10.0374C3.07533 10.7097 3.48353 11.3206 3.99812 11.8352C4.51271 12.3498 5.12362 12.758 5.79596 13.0365C6.46831 13.315 7.18892 13.4583 7.91667 13.4583C8.64441 13.4583 9.36503 13.315 10.0374 13.0365C10.7097 12.758 11.3206 12.3498 11.8352 11.8352C12.3498 11.3206 12.758 10.7097 13.0365 10.0374C13.315 9.36503 13.4583 8.64441 13.4583 7.91667C13.4583 7.18892 13.315 6.46831 13.0365 5.79596C12.758 5.12362 12.3498 4.51271 11.8352 3.99812C11.3206 3.48353 10.7097 3.07533 10.0374 2.79683C9.36503 2.51834 8.64441 2.375 7.91667 2.375C7.18892 2.375 6.46831 2.51834 5.79596 2.79683C5.12362 3.07533 4.51271 3.48353 3.99812 3.99812C3.48353 4.51271 3.07533 5.12362 2.79683 5.79596C2.51834 6.46831 2.375 7.18892 2.375 7.91667Z'
                  stroke='#6A6A6B'
                  strokeWidth='1.1'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
              </svg>
            </button>
          </div>
        )}

        <div
          className={clsx(
            `filter-manufacturers-list`,
            fullManufacturers && 'full'
          )}
        >
          {manufacturesList?.map(item => (
            <label key={item.id}>
              <input
                type={isRadio ? 'radio' : 'checkbox'}
                name='cng'
                value={item.id}
                checked={currentValue.some(v => v.id === item.id)}
                onClick={() => isRadio && onChangeSelect(item)}
                onChange={() => onChangeSelect(item)}
              />
              <span>{item.name}</span>
            </label>
          ))}

          {!!manufacturesList?.length && manufacturesList?.length > 10 && (
            <button
              className='manufacturers-more'
              onClick={() => setFullManufacturers(!fullManufacturers)}
            >
              {fullManufacturers ? 'Свернуть' : 'Показать все'}
              <svg
                xmlns='http://www.w3.org/2000/svg'
                width='12'
                height='12'
                viewBox='0 0 12 12'
                fill='none'
              >
                <path
                  d='M9.5 4.5L6 7.5L2.5 4.5'
                  stroke='#8A7DE7'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
              </svg>
            </button>
          )}
        </div>
      </div>
    );
  }

  // Рендер для стран
  return (
    <div className={clsx(styles.wrapper, classNameWrapper)}>
      {isSearch && (
        <div className='suppliers-filter-item__search'>
          <input
            placeholder='Поиск стран'
            value={search}
            onChange={onSearch}
          />
          <button type='submit'>
            <svg
              xmlns='http://www.w3.org/2000/svg'
              width='19'
              height='19'
              viewBox='0 0 19 19'
              fill='none'
            >
              <path
                d='M16.625 16.625L11.875 11.875M2.375 7.91667C2.375 8.64441 2.375 9.36503 2.79683 10.0374C3.07533 10.7097 3.48353 11.3206 3.99812 11.8352C4.51271 12.3498 5.12362 12.758 5.79596 13.0365C6.46831 13.315 7.18892 13.4583 7.91667 13.4583C8.64441 13.4583 9.36503 13.315 10.0374 13.0365C10.7097 12.758 11.3206 12.3498 11.8352 11.8352C12.3498 11.3206 12.758 10.7097 13.0365 10.0374C13.315 9.36503 13.4583 8.64441 13.4583 7.91667C13.4583 7.18892 13.315 6.46831 13.0365 5.79596C12.758 5.12362 12.3498 4.51271 11.8352 3.99812C11.3206 3.48353 10.7097 3.07533 10.0374 2.79683C9.36503 2.51834 8.64441 2.375 7.91667 2.375C7.18892 2.375 6.46831 2.51834 5.79596 2.79683C5.12362 3.07533 4.51271 3.48353 3.99812 3.99812C3.48353 4.51271 3.07533 5.12362 2.79683 5.79596C2.51834 6.46831 2.375 7.18892 2.375 7.91667Z'
                stroke='#6A6A6B'
                strokeWidth='1.1'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
            </svg>
          </button>
        </div>
      )}

      {filteredCountries.sort((a, b) =>
        String(a[0]).localeCompare(String(b[0]))
      ).map(([name, values]) => (
        <GroupBlock
          key={name}
          data={values.sort((a, b)=>String(a.name).localeCompare(String(b.name)))}
          name={name}
          onSelect={onChangeSelect}
          defaultValue={currentValue.filter(v => 'flag' in v) as TUtils.DataCountry[]}
        />
      ))}
    </div>
  );
};