import { reFormatNum } from '.';
/**
 * Склоняет слова в зависимости от числа.
 *
 * @param count - Количество.
 * @param words - Массив слов для склонения. Должен содержать три формы:
 *                [ед. число, род. число, мн. число].
 * @returns Строка с правильно склонённым словом.
 */
export const declineWords = (
	count: number,
	words: [string, string, string]
): string => {
	if (count % 10 === 1 && count % 100 !== 11) {
		return `${reFormatNum(count)} ${words[0]}`; // ед. число
	} else if (
		count % 10 >= 2 &&
		count % 10 <= 4 &&
		!(count % 100 >= 12 && count % 100 <= 14)
	) {
		return `${reFormatNum(count)} ${words[1]}`; // род. число
	} else {
		return `${reFormatNum(count)} ${words[2]}`; // мн. число
	}
};
