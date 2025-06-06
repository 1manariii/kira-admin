import { FC } from 'react';
import { Controller } from 'react-hook-form';
import { IPropsInput } from '../types';

import clsx from 'clsx';
import styles from './checkobx.module.scss';

export const Checkbox: FC<IPropsInput> = ({ name, label, control, rules }) => {
	return (
		<Controller
			name={name}
			control={control}
			rules={rules}
			render={({ field: { value, onChange } }) => {
				return (
					<label className={clsx(styles.wrapper)}>
						<input
							type='checkbox'
							name={name}
							checked={value}
							value={value}
							onChange={onChange}
						/>
						{label && <span>{label}</span>}
					</label>
				);
			}}
		/>
	);
};
