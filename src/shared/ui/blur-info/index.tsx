import clsx from 'clsx';
import { FC, PropsWithChildren } from 'react';
import { Link } from 'react-router';

interface IProps extends PropsWithChildren {
	authState: boolean;
	tariff?: string;
	textAuth?: string;
	textSub?: string;
	onlyAuth?: boolean;
	blurComponent?: React.ReactNode;
}

export const BlurInfo: FC<IProps> = ({
	children,
	authState,
	tariff,
	textAuth,
	textSub = 'Приобретите подписку',
	blurComponent,
	onlyAuth
}) => {
	return (
		<>
			{!authState || [undefined, 'Бесплатный'].includes(tariff) ? (
				<div className='blur-wrapper'>
					<div className='blur-all'>{blurComponent}</div>

					<div className={clsx('blur', 'blur-info')}>
						{(tariff === 'Бесплатный' || !tariff) && authState ? (
							<Link
								className='btn-register radius-zero'
								to={'/account/tariffs/'}
							>
								{textSub}
							</Link>
						) : (
							<Link className='btn-register' to={'/register/'}>
								{textAuth || (
									<>
										Зарегистрируйтесь <br />
										для просмотра поставщиков
									</>
								)}
							</Link>
						)}
					</div>
				</div>
			) : (
				children
			)}
		</>
	);
};
