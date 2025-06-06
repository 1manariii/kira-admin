import clsx from 'clsx';
import { FC, PropsWithChildren, useState } from 'react';

interface IProps extends PropsWithChildren {
	title: string;
	defaultValue?: boolean;
}
export const FilterDropdown: FC<IProps> = ({
	title,
	children,
	defaultValue
}) => {
	const [isOpen, setIsOpen] = useState(defaultValue);
	return (
		<div className='dropdown-wrapper'>
			<p
				className={clsx(
					'sidebar-nav-filter-header',
					isOpen ? 'opened' : 'closed'
				)}
				onClick={() => setIsOpen(prev => !prev)}
			>
				{title}
				<i>
					<svg
						xmlns='http://www.w3.org/2000/svg'
						width='12'
						height='6'
						viewBox='0 0 12 6'
						fill='none'
					>
						<path
							d='M0.750609 0.75L6.00061 5.25L11.2506 0.75'
							stroke='#333333'
							strokeWidth='1.5'
							strokeLinecap='round'
							strokeLinejoin='round'
						/>
					</svg>
				</i>
			</p>
			{isOpen && <>{children}</>}
		</div>
	);
};
