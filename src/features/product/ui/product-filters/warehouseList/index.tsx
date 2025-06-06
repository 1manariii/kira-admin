import clsx from 'clsx';
import { warehouseList } from '../../../constants';
import { FC, useEffect, useState } from 'react';
import styles from '../product.module.scss';

interface IProps {
	onChange: (data: any) => void;
	warehouseActive?: number[] | null;
}

export const WarehouseList: FC<IProps> = ({ onChange, warehouseActive }) => {
	const [warehouseActiveDefault, setWarehouseActive] = useState<
		number[] | null
	>(null);

	const onClickChange = (v: any) => {
		onChange(v);
		const id = v.value;
		setWarehouseActive(prev => {
			if (!prev) return [id];
			if (prev.includes(id)) {
				const cleanFilter = prev.filter(v => v !== id);
				return cleanFilter;
			}
			return [...prev, id];
		});
	};

	useEffect(() => {
		if (warehouseActive) {
			setWarehouseActive(warehouseActive);
		}
	}, [warehouseActive?.toString()]);
	return (
		<div className={styles.warehouse}>
			{warehouseList.map(v => {
				return (
					<div
						onClick={() => {
							onClickChange(v);
						}}
						className={clsx(
							styles.warehouseItem,
							warehouseActiveDefault?.includes(v.value) && styles.active
						)}
						key={v.value}
					>
						<span>{v.label.icon}</span> — {v.label.text}
					</div>
				);
			})}
		</div>
	);
};
