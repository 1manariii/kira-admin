import clsx from 'clsx';
import { FC } from 'react';
import { Button } from 'shared/ui/form/button';
import './TableSelfFilter.scss';
import { FilterDropdown } from 'features/main/ui/table-filter/slices';
import { WarehouseList } from 'features/product/ui/product-filters/warehouseList';

interface IProps {
  isOpen?: boolean;
  toggleSidebar: () => void;
  onSubmit: () => void;
  setSortType: React.Dispatch<React.SetStateAction<"price" | "-price" | "updated_at" | "-updated_at" | "stock_available" | "-stock_available" | "default">>;
}
export const TableSelfFilter: FC<IProps> = ({
  isOpen,
  toggleSidebar,
  onSubmit,
  setSortType
}) => {
  return (
    <>
      <div
        onClick={toggleSidebar}
        className={clsx('overlay', isOpen && 'open')}
      />
      <div className={clsx('sidebar', isOpen && 'open')}>
        <nav className={`sidebar-nav`}>
          <div className='search-filter__header'>
            Фильтрация
            <button className='sidebar-close' onClick={toggleSidebar}>
              <svg
                width='37'
                height='37'
                viewBox='0 0 37 37'
                fill='none'
                xmlns='http://www.w3.org/2000/svg'
              >
                <path
                  d='M22.875 14.125L14.125 22.875M14.125 14.125L22.8749 22.875'
                  // stroke='#8A7DE7'
                  stroke='white'
                  strokeWidth='1.5'
                  strokeLinecap='round'
                />
                <path
                  d='M36 18.5C36 26.7496 36 30.8744 33.4372 33.4372C30.8744 36 26.7496 36 18.5 36C10.2504 36 6.12563 36 3.56282 33.4372C1 30.8744 1 26.7496 1 18.5C1 10.2504 1 6.12563 3.56282 3.56282C6.12563 1 10.2504 1 18.5 1C26.7496 1 30.8744 1 33.4372 3.56282C35.1412 5.26686 35.7122 7.66147 35.9036 11.5'
                  // stroke='#8A7DE7'
                  stroke='white'
                  strokeWidth='1.5'
                  strokeLinecap='round'
                />
              </svg>
            </button>
          </div>
          <div className='sidebar-filter-wrapper'>
            <Button onClick={() => setSortType('default')} mode='outline'>По умолчанию</Button>
            <FilterDropdown title='Цена' children={
              <div style={{display: 'flex', flexDirection: 'column', gap: '8px'}}>
                <Button onClick={() => setSortType('-price')}>По убыванию цены</Button>
                <Button onClick={() => setSortType('price')}>По возрастанию цены</Button>
              </div>
            } />
            <FilterDropdown title='Количество' children={
              <div style={{display: 'flex', flexDirection: 'column', gap: '8px'}}>
                <Button onClick={() => setSortType('-stock_available')}>По убыванию кол-ва</Button>
                <Button onClick={() => setSortType('stock_available')}>По возрастанию кол-ва</Button>
              </div>
            } />
            <FilterDropdown title='По дате обновления' children={
              <div style={{display: 'flex', flexDirection: 'column', gap: '8px'}}>
                <Button onClick={() => setSortType('-stock_available')}>От нового к старому</Button>
                <Button onClick={() => setSortType('stock_available')}>От старого к новому</Button>
              </div>
            } />
          </div>

          <div>
            <button className='filter-apply' onClick={onSubmit}>
              Применить
            </button>
          </div>
        </nav>
      </div>
    </>
  );
};
