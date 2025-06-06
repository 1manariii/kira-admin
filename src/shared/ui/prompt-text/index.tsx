import clsx from 'clsx';
import { FC, PropsWithChildren } from 'react';
import { InfoIconJSX } from '../../assets/svg/common';

interface IProps extends PropsWithChildren {
	text: string;
	className?: string;
	align?: 'left' | 'right' | 'top' | 'bottom';
	zIndex?: number;
}

export const PromptText: FC<IProps> = ({
	text,
	children,
	align,
	className,
	zIndex
}) => {
	return (
		<>
			<div className={clsx('input-note', className)} style={{ zIndex }}>
				{children || <InfoIconJSX />}

				<div className={clsx('input-note-desc', align)}>{text}</div>
			</div>
		</>
	);
};
