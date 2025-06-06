import clsx from 'clsx';
import { FC, useState } from 'react';
import ClampLines from 'react-clamp-lines';

interface IProps {
	text: string;
	lines?: number;
}

export const TextToggle: FC<IProps> = ({ text = '', lines = 2 }) => {
	const [isExpanded, setIsExpanded] = useState(false);

	const toggleText = () => {
		setIsExpanded(!isExpanded);
	};

	return (
		<div className={clsx('collapsible-text', true && 'open')}>
			<ClampLines
				text={text}
				id='custom'
				lines={lines}
				moreText='Раскрыть'
				lessText='Скрыть'
				className='custom-class'
				ellipsis='...'
				innerElement='span'
			/>
		</div>
	);
};
