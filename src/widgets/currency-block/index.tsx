import { IoArrowDownSharp, IoArrowUpSharp } from 'react-icons/io5';
import { useValueCurrency } from 'shared/hooks';
import 'widgets/products/ProductPage.scss'
export const CurrencyBlock = () => {
	const { getCountCurrency, currenciesExchange, getChangePercent, currency } =
		useValueCurrency();

	const isRub = currency === 'RUB';
	const isEur = currency === 'EUR';
	const isUSD = currency === 'USD';

	const isSelectedData = getChangePercent(currency);
	const isUsdData = getChangePercent('USD');
	const isEurData = getChangePercent('EUR');

	const selectedCurrency = currenciesExchange?.[currency];
	const selectedCurrencyValue =
		selectedCurrency?.current || selectedCurrency?.base;

	const roundedValue = selectedCurrencyValue
		? parseFloat(selectedCurrencyValue).toFixed(2)
		: null;

	const dateUpdate = selectedCurrency?.created_at;

	return (
		<div>
			{/* //TODO */}
			{/* <div className='update-currencies'>
				{dateUpdate &&
					`Обновлено: ${getFormattedDate(dateUpdate, 'dd.MM.yy HH:mm')}`}
			</div> */}
			<div className='product-page-currencies'>
				<p>
					{!!currenciesExchange && <>$ {getCountCurrency('USD')}</>}{' '}
					{isRub &&
						isUsdData.isHaveChange &&
						(isSelectedData?.fallenExchangeRate ? (
							<IoArrowDownSharp color={'#FF0000'} />
						) : (
							<IoArrowUpSharp color={'#21BF54'} />
						))}
				</p>
				<p>
					{!!currenciesExchange && <>€ {getCountCurrency('EUR')}</>}
					{isRub &&
						isEurData.isHaveChange &&
						(isSelectedData?.fallenExchangeRate ? (
							<IoArrowDownSharp color={'#FF0000'} />
						) : (
							<IoArrowUpSharp color={'#21BF54'} />
						))}
				</p>
			</div>
		</div>
	);
};
