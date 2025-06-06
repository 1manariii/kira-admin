import clsx from 'clsx';
import { FC, PropsWithChildren } from 'react';
import Popup from 'reactjs-popup';

interface IProps extends PropsWithChildren {
	isOpen: boolean;
	onClose: () => void;
	title?: string;
	wrapperClassName?: string;
	maxWidth?: number;
	onCloseClickDocument?: boolean;
	titleDesc?: string;
}

export const Modal: FC<IProps> = ({
	isOpen,
	onClose,
	title,
	wrapperClassName,
	children,
	maxWidth,
	titleDesc,
	onCloseClickDocument
}) => {
	return (
		<Popup
			className={clsx('modal-complaint', wrapperClassName)}
			open={isOpen}
			closeOnDocumentClick={!onCloseClickDocument}
			onClose={onClose}
			contentStyle={{
				maxWidth: `${maxWidth}px`,
				borderRadius: '15px',
				width: maxWidth ? '100%' : undefined,
				background: '#fff'
			}}
			overlayStyle={{
				background: 'rgba(0, 0, 0, 0.5)'
			}}
		>
			<div className='requisites-popup-header'>
				<h1>
					{title}
					{titleDesc && (
						<>
							<span className='modal__close'>
								<svg
									xmlns='http://www.w3.org/2000/svg'
									width='18'
									height='18'
									viewBox='0 0 18 18'
									fill='none'
								>
									<path
										d='M7.59375 6.65625C7.59375 5.8796 8.22335 5.25 9 5.25C9.77665 5.25 10.4062 5.8796 10.4062 6.65625C10.4062 7.17183 10.1288 7.62261 9.71502 7.86741C9.35853 8.07832 9 8.39829 9 8.8125V9.75'
										stroke='#777777'
										strokeLinecap='round'
									/>
									<circle cx='9' cy='12' r='0.75' fill='#777777' />
									<path
										d='M5.25 2.50337C6.35315 1.86523 7.63392 1.5 9 1.5C13.1421 1.5 16.5 4.85786 16.5 9C16.5 13.1421 13.1421 16.5 9 16.5C4.85786 16.5 1.5 13.1421 1.5 9C1.5 7.63392 1.86523 6.35315 2.50337 5.25'
										stroke='#777777'
										strokeLinecap='round'
									/>
								</svg>
							</span>
							<span className='note-text'>
								Выберите проект или создайте новый, чтобы добавить товар в
								список
							</span>
						</>
					)}
				</h1>
				<button className='modal__close' type='button' onClick={onClose}>
					<svg
						width='32'
						height='32'
						viewBox='0 0 32 32'
						fill='none'
						xmlns='http://www.w3.org/2000/svg'
					>
						<path
							d='M19.75 12.25L12.25 19.75M12.25 12.25L19.7499 19.75'
							stroke='#8A7DE7'
							strokeWidth='1.5'
							strokeLinecap='round'
						/>
						<path
							d='M31 16C31 23.0711 31 26.6066 28.8033 28.8033C26.6066 31 23.0711 31 16 31C8.92893 31 5.3934 31 3.1967 28.8033C1 26.6066 1 23.0711 1 16C1 8.92893 1 5.3934 3.1967 3.1967C5.3934 1 8.92893 1 16 1C23.0711 1 26.6066 1 28.8033 3.1967C30.2639 4.65731 30.7533 6.70983 30.9173 10'
							stroke='#8A7DE7'
							strokeWidth='1.5'
							strokeLinecap='round'
						/>
					</svg>
				</button>
			</div>
			{children}
		</Popup>
	);
};
