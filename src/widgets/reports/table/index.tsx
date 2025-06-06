import clsx from 'clsx';

import RUFlag from 'assets/flags/RU.svg';
import { FC } from 'react';
import { TReport, TUtils } from '../../../shared/services/types';
import { TextToggle } from '../../../shared/ui/collapsible';
import { getFormattedDate } from '../../../shared/utils';
import { TableMobile } from './TableMobile';
import { useCheckFreeReport } from '../../../features/report/api/useCheckFreeReport';

interface IProps {
	settingsParam?: string[];
	reportList: TReport.CompanyReportData[];
	countries: TUtils.DataCountry[];
	onSelect: (inn: TReport.CompanyReportData) => void;
	accessData: number;
}

export const tariffsBlur = [undefined, 5, 7];

export const TableProducts: FC<IProps> = ({
	countries,
	reportList,
	onSelect,
	accessData
}) => {
	return (
		<>
			<div className='product-table'>
				<table>
					<thead>
						<tr>
							<th className='country-col'>Страна</th>

							<th className='article-col'>ИНН</th>
							<th className={clsx('article-col')}>Наименование</th>
							<th className={clsx('date-col')}>Дата регистрации</th>
							<th className={clsx('available-col', 'article-col-name')}>
								Юридический адрес
							</th>
							<th className={clsx('available-col')}>Руководитель</th>
							{<th className='tolist-col'></th>}
						</tr>
					</thead>
					<tbody>
						{reportList.map(i => {
							return (
								<tr key={i.inn}>
									<td className='country-col' aria-label='Страна'>
										<img
											src={RUFlag}
											height='24'
											width='34'
											loading='lazy'
											alt='country'
										/>
									</td>
									<td className='article-col' aria-label='ИНН'>
										<TextToggle text={i.inn || ''} lines={1} />
									</td>
									<td className={clsx('instock-col')} aria-label='Название'>
										<TextToggle text={i.name?.replace('/', '')} lines={1} />
									</td>
									<td
										className={clsx('available-col')}
										aria-label='Дата регистрации'
									>
										<p>{getFormattedDate(i.date, 'dd.MM.yyyy')}</p>
									</td>
									<td className={clsx('instock-col')} aria-label='На складе'>
										<p>
											<TextToggle text={i.address || ''} lines={2} />
										</p>
									</td>

									<td className='transit-col' aria-label='Транзит'>
										<p>{i.manager}</p>
									</td>

									<td
										className={clsx(
											'tolist-col manufacturer-col',
											'tolist-button '
										)}
										aria-label='В список'
										onClick={() => {
											onSelect?.(i);
										}}
									>{accessData === 204 ? (
									
											<p>Получить</p>
									
									) : (
											<p>Купить отчёт за 49 ₽</p>
									)}

									</td>
								</tr>
							);
						})}
					</tbody>
				</table>
			</div>

			<TableMobile
				reportList={reportList}
				countries={countries}
				onSelect={onSelect}
			/>
		</>
	);
};
