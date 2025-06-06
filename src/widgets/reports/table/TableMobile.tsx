import RUFlag from 'assets/flags/RU.svg';
import { useCheckFreeReport } from '../../../features/report/api/useCheckFreeReport';
import { FC } from 'react';
import { TReport } from '../../../shared/services/types';
import { TUtils } from '../../../shared/services/types/utils.types';
import { getFormattedDate } from '../../../shared/utils';

export interface IProps {
	reportList: TReport.CompanyReportData[];
	countries: TUtils.DataCountry[];
	onSelect: (inn: TReport.CompanyReportData) => void;
}

export const TableMobile: FC<IProps> = ({
	reportList,
	countries,
	onSelect
}) => {
	const { data: accessData } = useCheckFreeReport()
	return (
		<div className='products-mob'>
			{reportList.map(i => {
				return (
					<div className='products-mob-item' key={i.inn}>
						{
							<div className='products-mob-item__row'>
								<div className='products-mob-item__col-name'>
									<br />
									ИНН
								</div>
								<div className='products-mob-item__col-value'>
									<>
										<img
											src={RUFlag}
											height='24'
											width='34'
											loading='lazy'
											alt='image'
										/>

										<p className='code'>{i.inn}</p>
									</>
								</div>
							</div>
						}
						<div className='products-mob-item__row'>
							<div className='products-mob-item__col-name'>Наименование</div>
							<div className='products-mob-item__col-value'>
								<p>{i.name}</p>
							</div>
						</div>
						<div className='products-mob-item__row'>
							<div className='products-mob-item__col-name'>
								Юридический адрес
							</div>
							<div
								className='products-mob-item__col-value'
								aria-label='Доступно'
							>
								<p>{i.address}</p>
							</div>
						</div>
						<div className='products-mob-item__row'>
							<div className='products-mob-item__col-name'>Руководитель</div>
							<div
								className='products-mob-item__col-value'
								aria-label='В транзите'
							>
								<p>{i.manager}</p>
							</div>
						</div>

						<div className='products-mob-item__row'>
							<div className='products-mob-item__col-name products-mob-item__col-name-center'>
								Дата. регистрации
							</div>
							<div className='products-mob-item__col-value'>
								<div className='price'>
									<p>{getFormattedDate(i.date, 'dd.MM.yyyy')}</p>
								</div>
								<div
									onClick={() => {
										onSelect(i);
									}}
									className='btn'
								>
									{accessData === 204 ? 'Получить' : 'Купить отчет'}
								</div>
							</div>
						</div>
					</div>
				);
			})}
		</div>
	);
};
