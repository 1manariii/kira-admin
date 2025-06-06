import React from 'react';

interface IProps {
	workDays: number[];
}

const getShortWeekdayName = (dayNumber: number) => {
	const days = ['ПН', 'ВТ', 'СР', 'ЧТ', 'ПТ', 'СБ', 'ВС'];

	if (dayNumber < 1 || dayNumber > 7) {
		throw new Error('Номер дня должен быть от 1 до 7');
	}

	return days[dayNumber - 1];
};

const groupWorkDays = (workDays: number[]) => {
	const sortedDays = workDays.sort((a, b) => a - b);
	const grouped: string[] = [];
	let start = sortedDays[0];
	let end = sortedDays[0];

	for (let i = 1; i <= sortedDays.length; i++) {
		if (sortedDays[i] === end + 1) {
			end = sortedDays[i];
		} else {
			if (start === end) {
				grouped.push(getShortWeekdayName(start));
			} else {
				grouped.push(
					`${getShortWeekdayName(start)}-${getShortWeekdayName(end)}`
				);
			}
			start = sortedDays[i];
			end = sortedDays[i];
		}
	}

	return grouped.join(', ');
};

export const WorkDays: React.FC<IProps> = ({ workDays }) => {
	return (
		<div>
			{workDays && workDays.length > 0 ? (
				<div>{groupWorkDays(workDays)}</div>
			) : (
				<div>Нет рабочих дней</div>
			)}
		</div>
	);
};
