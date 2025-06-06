import React, { useEffect, useState } from 'react';
import './TransitionLoader.scss';

/**
 * Компонент индикатора загрузки при переходе между поддоменами
 */
export const TransitionLoader: React.FC = () => {
	return (
		<div className='domain-transition-overlay'>
			<div className='domain-transition-spinner'>
				<div className='spinner-circle'></div>
				<div className='spinner-text'>Переход на другой раздел...</div>
			</div>
		</div>
	);
};

export const useDomainTransition = () => {
	const [isTransitioning, setIsTransitioning] = useState(false);

	const startTransition = (url: string) => {
		setIsTransitioning(true);

		// Задержка для визуального эффекта загрузки
		setTimeout(() => {
			window.location.href = url;
		}, 600);
	};

	useEffect(() => {
		return () => {
			setIsTransitioning(false);
		};
	}, []);

	return {
		isTransitioning,
		startTransition
	};
};

export const DomainTransitionProvider: React.FC<{
	children: React.ReactNode;
}> = ({ children }) => {
	const [isTransitioning, setIsTransitioning] = useState(false);

	useEffect(() => {
		if (typeof window === 'undefined') return
		(window as any).startDomainTransition = (url: string) => {
			setIsTransitioning(true);

			setTimeout(() => {
				window.location.href = url;
			}, 600);
		};

		return () => {
			delete (window as any).startDomainTransition;
		};
	}, []);

	return (
		<>
			{children}
			{isTransitioning && <TransitionLoader />}
		</>
	);
};
