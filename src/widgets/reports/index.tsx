import clsx from 'clsx';
import { ButtonUp } from '../../features/button-up';

import { useGerReports } from '../../features/report/api';
import { ModalOrderReport } from '../../features/report/ui';
import { useGetCountries } from '../../features/utils/api';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { reportImg } from '../../shared/assets/img/report';
import { useQueryParams } from '../../shared/hooks';
import { TReport } from '../../shared/services/types';
import { Loader } from '../../shared/ui/loader';
import { PromptText } from '../../shared/ui/prompt-text';
import { createStringFromObject } from '../products/helpers';
import './ReportPage.scss';
import { getQueryParams } from './helders';
import { TableProducts } from './table';
import { useCheckFreeReport } from '../../features/report/api/useCheckFreeReport';

const ReportPage = () => {
	const params = useQueryParams() as any;
	const [isOpen, setIsOpen] = useState(false);
	const myRef = useRef<HTMLDivElement>(null);
	const [dataReport, setDataReport] =
		useState<TReport.CompanyReportData | null>(null);

	const [searchText, setSearchText] = useState('');

	const [emptyProducts, setEmptyProducts] = useState(false);
	const [isEmptySearch, setIsEmptySearch] = useState(false);

	const { data: reportList, isLoading, isError } = useGerReports(params);

	const { data: countries } = useGetCountries();

	const [searchbarButtonsMob, setSearchbarButtonsMob] = useState(false);
	const { data: accessData } = useCheckFreeReport()

	const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		const { value } = event.target;
		setSearchText(value);
	};

	const location = useLocation();
	const navigate = useNavigate();

	const getProducts = async () => {
		const query = getQueryParams()?.query;
		setSearchText(decodeURI(query || '').replace('$', '#'));
	};

	const query = getQueryParams()?.query;
	useEffect(() => {
		if (reportList?.length && !isError) {
			setEmptyProducts(false);
		} else if (((reportList && isError) || isError) && !!query) {
			setEmptyProducts(true);
		} else if (!reportList?.length && query) {
			setEmptyProducts(true);
		}
	}, [reportList, isError, query]);

	useLayoutEffect(() => {
		getProducts();
		setIsEmptySearch(false);
	}, [location.pathname, location.search]);

	useLayoutEffect(() => {
		if (typeof window === 'undefined') return
		const appNode = window.document.querySelector('.App');

		if (getQueryParams()?.query) {
			if (myRef.current) {
				appNode!.classList.add('visible');

				myRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
			} else {
				appNode!.classList.remove('visible');
			}
		}
		return () => {
			appNode!.classList.remove('visible');
		};
	}, [!!getQueryParams()?.query]);

	const setSearchPath = (isChange?: boolean) => {
		const search = getQueryParams()?.search;
		const searchRes = (searchText || search)?.replace('#', '$');

		if (isLoading) return;
		if (!search?.trim() && !searchText?.trim()) {
			return setIsEmptySearch(true);
		}
		setIsEmptySearch(false);

		const nav = {
			query: searchRes
		};

		const navString = createStringFromObject(nav);

		const searchPath = `/report/?${navString}`;

		navigate(searchPath);
	};

	useEffect(() => {
		if (location.pathname === '/') {
			setSearchText('');
		}
	}, [location]);

	const descUKAP = `УКЭП (Усиленная Квалифицированная Электронная Подпись) — цифровой реквизит, обладающий юридической силой, эквивалентной собственноручной подписи, с соблюдением требований криптографической защиты.
`;

	const dataList = [
		{
			title: '● Сводный аналитический отчет KИRA.Досье',
			desc: (
				<>
					Включает детализированное досье с визуализацией данных (графики,
					диаграммы) и ключевыми экономическими показателями.
				</>
			)
		},
		{
			title: '● Бухгалтерская (финансовая) отчетность за последние три года',
			desc: (
				<>
					Предоставляется в формате, заверенном
					<PromptText
						className={'report-prompt'}
						text={descUKAP}
						align='top'
						children={' УКЭП'}
					/>
					. В случае отсутствия полного трехлетнего периода отчетности,
					предоставляются все имеющиеся и принятые ФНС документы на текущую
					дату.
				</>
			)
		},
		{
			title: '● Актуальная выписка из ЕГРЮЛ/ЕГРИП',

			desc: (
				<>
					Документ формируется с применением
					<PromptText
						className={'report-prompt'}
						text={descUKAP}
						align='top'
						children={' УКЭП'}
					/>
					.
				</>
			)
		},
		{
			title: '● Сведения из Реестра МСП',
			desc: (
				<>
					Если организация/ИП зарегистрированы в Едином реестре субъектов малого
					и среднего предпринимательства, предоставляется соответствующая
					выписка, подписанная
					<PromptText
						className={'report-prompt'}
						text={descUKAP}
						align='top'
						children={' УКЭП'}
					/>
					.
				</>
			)
		},
		{
			title: '● Подтверждение кодов ОК ТЭИ',
			desc: (
				<>
					Официальное уведомление с указанием общероссийских классификаторов
					технико-экономической информации.
				</>
			)
		}
	];

	return (
		<section className='report-page'>
			<section className='landing-banner'>
				<div className='container'>
					<div className='landing-banner__block'>
						<div className='landing-banner__info'>
							<div className='landing-title-report'>
								<span>KИRA.</span>
								<h1>ДОСЬЕ</h1>
							</div>
							<p>
								KIRA собрал всю информацию о компаниях - о руководителях и
								учредителях, финансовые результаты и бухгалтерскую отчетность,
								участие в контрактах и тендерах, все проверки и исполнительные
								производства в отношении компаний.
							</p>
						</div>
						<div className='landing-banner__info'>
							<p>Вы получите:</p>
							{dataList.map(v => {
								return (
									<>
										<p style={{ margin: 0 }}>{v.title}</p>
										<p style={{ margin: 0, position: 'relative' }}>{v.desc}</p>
									</>
								);
							})}

							<div
								className={clsx(
									'product-searchbar',
									searchbarButtonsMob && 'index-top'
								)}
							>
								<form
									onSubmit={e => {
										e.preventDefault();
										setSearchPath();
									}}
								>
									<div className='product-searchbar-block'>
										<input
											value={searchText}
											onChange={handleSearchChange}
											type='text'
											placeholder='Поиск по названию, адресу, ИНН, ОГРН, КПП и ФИО'
											required
										/>
										<button className='button-green'>
											<span>Проверить компанию</span>
										</button>
									</div>
								</form>
							</div>
						</div>
						<div className='landing-banner__img'>
							<img src={reportImg} loading='lazy' alt='Поставщикам' />
						</div>
					</div>
				</div>
			</section>
			<div className='container main'>
				{isLoading && <Loader isFixed />}

				<div className='product-page__row' ref={myRef}>
					{!!emptyProducts && !isLoading && (
						<p className='emptyproducts-message'>
							К сожалению, по данному запросу не было найдено нужных вам
							компаний
						</p>
					)}

					{!!isEmptySearch && (
						<p className='emptyproducts-message'>Заполните поле поиска</p>
					)}
					{!!reportList?.length && (
						<TableProducts
							countries={countries || []}
							onSelect={(data: TReport.CompanyReportData) => {
								setIsOpen(true);
								setDataReport(data);
							}}
							reportList={reportList}
							accessData={accessData || 403}
						/>
					)}
				</div>
			</div>

			<ModalOrderReport
				dataReport={dataReport!}
				isOpen={isOpen}
				onClose={() => {
					setIsOpen(false);
					setDataReport(null);
				}}
			/>
			<ButtonUp />
		</section>
	);
};

export default ReportPage;
