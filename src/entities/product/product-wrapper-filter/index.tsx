import clsx from 'clsx';
import {
	FC,
	PropsWithChildren,
	ReactElement,
	useEffect,
	useRef,
	useState
} from 'react';
import { IoIosArrowDown } from 'react-icons/io';
import { useOutsideClick } from '../../../shared/hooks';
import { Button } from '../../../shared/ui/form/button';
import styles from './product-wrapper-filter.module.scss';

interface IProps extends PropsWithChildren {
	name: string;
	icon: ReactElement;
	mode?: 'large';
	onClick?: () => void;
}

export const ProductWrapperFilter: FC<IProps> = ({
	icon,
	name,
	children,
	onClick,
	mode
}) => {
	const [isOpen, setIsOpen] = useState(false);
	const { ref } = useOutsideClick(setIsOpen);
	const [dropdownPosition, setDropdownPosition] = useState<{
		left: number;
	} | null>(null);
	const wrapperRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (isOpen && wrapperRef.current) {
			const { right, width } = wrapperRef.current.getBoundingClientRect();
			const windowWidth = window.innerWidth;


			// Если блок выходит за пределы окна, изменяем позицию
			if (right > windowWidth) {
				setDropdownPosition({ left: -width / 2 }); // Сдвигаем влево
			} else {
				setDropdownPosition(null); // Оставляем по умолчанию
			}
		} else {
			// Сбрасываем позицию при закрытии
			setDropdownPosition(null);
		}
	}, [isOpen]);

	return (
		<div
			ref={ref}
			className={clsx(
				styles.wrapper,
				isOpen && styles.active,
				styles[mode || '']
			)}
		>
			<div
				className={clsx(styles.wrappBlock, isOpen && styles.active)}
				onClick={() => {
					setIsOpen(prev => !prev);
				}}
			>
				{icon}
				<div className={styles.name}>{name}</div>
				<div className={styles.arrow}>
					<IoIosArrowDown />
				</div>
			</div>
			<div
				className={styles.body}
				ref={wrapperRef}
				// style={dropdownPosition ? { left: dropdownPosition.left } : {}}
				style={
					dropdownPosition
						? { transform: `translateX(${dropdownPosition.left}px)` }
						: {}
				}
			>
				{isOpen && (
					<>{children || <span className={styles.empty}>Отсутствует</span>}</>
				)}
				{children && (
					<div className={styles.button}>
						<Button
							size='small'
							mode='contain'
							onClick={() => {
								onClick?.();
								setIsOpen(false);
							}}
						>
							Применить
						</Button>
					</div>
				)}
			</div>
		</div>
	);
};
