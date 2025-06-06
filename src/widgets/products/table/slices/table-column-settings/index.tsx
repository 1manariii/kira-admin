import { IoSettingsOutline } from 'react-icons/io5';

import clsx from 'clsx';
import { FC, PropsWithChildren, useState } from 'react';
import { useOutsideClick } from '../../../../../shared/hooks';
import { TCommon } from '../../../../../shared/services/types';
import { Button } from '../../../../../shared/ui/form/button';
import styles from './settings.module.scss';

interface IProps extends PropsWithChildren {
	options?: TCommon.TOption[];
	checkedList: string[];
	onChange: any;
	onSubmit: any;
}
export const TableColumnSetting: FC<IProps> = ({
	options,
	checkedList,
	onChange,
	onSubmit,
	children
}) => {
	const [isOpen, setIsOpen] = useState(false);
	const { ref } = useOutsideClick(setIsOpen);

	return (
		<div className={clsx(styles.wrapper, isOpen && styles.isOpen)} ref={ref}>
			<div className={styles.flex} onClick={() => setIsOpen(prev => !prev)}>
				{children}
				<div className={styles.icon}>
					<IoSettingsOutline />
				</div>
			</div>
			<div className={styles.listWrapper}>
				<div className={clsx(styles.list)}>
					{options?.map(item => {
						return (
							<div className={styles.item} key={item.value}>
								<label className='sidebar-nav-options' key={item.value}>
									<input
										type='checkbox'
										name='supplier'
										value={item.value}
										onChange={onChange}
										// @ts-ignore
										checked={checkedList?.includes(item.value)}
									/>
									<span>{item.label}</span>
								</label>
							</div>
						);
					})}
				</div>
				<Button
					size='small'
					mode='contain'
					onClick={() => {
						onSubmit();
						setIsOpen(false);
					}}
				>
					Применить
				</Button>
			</div>
		</div>
	);
};
