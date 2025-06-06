import { useGetCountries, useGetExchange } from '../../features/utils/api';
import { useContext } from 'react';
import CommonContext from '../../services/AuthContext';
import { TUtils } from '../services/types';

function roundIfNotInteger(
	value: number,
	fixedNum: number,
	unrounded?: boolean
) {
	const precision = Math.pow(10, fixedNum);

	if (!Number.isInteger(value) && !unrounded) {
		// Форматируем с учётом дробной части
		return new Intl.NumberFormat('ru-RU').format(
			Math.round(value * precision) / precision
		);
	}

	const resultValue = new Intl.NumberFormat('ru-RU').format(value);

	// Возвращаем число как есть, если оно целое
	return resultValue.replace(',', '.');
}

export function useValueCurrency(
	hasCountryCurrency?: boolean,
	fixedNum: number = 2
) {
	const { data: exchangeRates } = useGetExchange();
	const { data: countries } = useGetCountries();
	const { currentCurrency } = useContext(CommonContext);

	const { label = 'RUB' } = currentCurrency;

	// Универсальная функция для преобразования строк в числа
	const parseValue = (value: number | string) => {
		const parsedValue = Number(
			value.toString().replaceAll(',', '.').replaceAll(' ', '')
		);

		return isNaN(parsedValue) ? value : parsedValue;
	};
	const updateExchange = (data: TUtils.ExchangeData) => {
		return data.current || data.base;
	};

	const getCurrencyCounty = (
		value?: number | string,
		unrounded?: boolean,
		isUSD?: boolean,
		isRUB?: boolean
	) => {
		if ([0, '0.00'].includes(value || 0)) {
			return 'Уточняйте';
		}
		if (!value) {
			return undefined;
		}
		if (!exchangeRates || !label || label === 'RUB') {
			const numValue = parseValue(value);
			if (typeof numValue === 'string') return value;

			const resultValue = roundIfNotInteger(numValue, fixedNum, unrounded);

			return hasCountryCurrency ? `${resultValue} ${label}` : resultValue;
		}

		const currencyToRub = Number(updateExchange(exchangeRates[label])) || 1;
		const usdToRub =
			Number(updateExchange(exchangeRates[isRUB ? 'RUB' : 'USD'])) || 1;

		const numValue = parseValue(value);
		if (typeof numValue === 'string') return value;

		if (isUSD || (label === 'USD' && !isRUB)) {
			return roundIfNotInteger(numValue, fixedNum, unrounded);
		}

		const priceInRub = numValue * usdToRub;
		// Переводим цену в рубли, а затем в KZT
		const priceInKzt = priceInRub / currencyToRub;

		const resultValue = roundIfNotInteger(priceInKzt, fixedNum);

		return hasCountryCurrency ? `${resultValue} ${label}` : resultValue;
	};

	const getCountCurrency = (currency: 'USD' | 'EUR') => {
		if (!exchangeRates) return undefined;

		if (!label || label === 'RUB') {
			return Number(updateExchange(exchangeRates[currency])).toFixed(2);
		}

		const rate =
			Number(updateExchange(exchangeRates[currency])) /
			Number(updateExchange(exchangeRates[label]) || 1);
		return (Math.floor(rate * 100) / 100).toFixed(2);
	};

	function roundUpToTwoDecimals(num: number) {
		return (Math.ceil(num * 100) / 100).toString();
	}
	const getChangePercent = (currency: string) => {
		const exchangeData = exchangeRates?.[currency];
		if (!exchangeData?.current || !exchangeRates)
			return {
				percent: null,
				fallenExchangeRate: null,
				isHaveChange: false
			};

		const percent = roundUpToTwoDecimals(
			(+exchangeData.current - +exchangeData.base) / 100
		);

		return {
			percent,
			isHaveChange: exchangeData.current
				? +exchangeData.current - +exchangeData.base !== 0
				: false,
			fallenExchangeRate: percent.includes('-')
		};
	};

	const country =
		countries?.find(item => item.id === currentCurrency?.value)?.name ||
		'Россия';

	return {
		getCurrencyCounty,
		getCountCurrency,
		getChangePercent,
		roundIfNotInteger,
		currency: label,
		country,
		currenciesExchange: exchangeRates
	};
}
