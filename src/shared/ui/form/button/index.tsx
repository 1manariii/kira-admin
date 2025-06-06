import React, { FC, PropsWithChildren } from 'react';

import clsx from 'clsx';
import { Link } from 'react-router';
import styles from './button.module.scss';

interface IProps
	extends React.DetailedHTMLProps<
			React.ButtonHTMLAttributes<HTMLButtonElement>,
			HTMLButtonElement
		>,
		PropsWithChildren {
	to?: string;
	maxW?: string;

	mode?: 'contain' | 'outline' | 'landing';
	size?: 'small' | 'default' | 'large';
}

export const Button: FC<IProps> = ({
	children,
	className,
	to,
	mode = 'contain',
	size = 'default',
	maxW,
	...rest
}) => {
	return (
		<button
			className={clsx(styles.wrapper, styles[mode], styles[size], className)}
			style={{ maxWidth: maxW }}
			{...rest}
		>
			{to ? <Link to={to}>{children}</Link> : children}
		</button>
	);
};
