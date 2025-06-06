import clsx from 'clsx';
import { useEffect, useState } from 'react';
import { FaArrowUp } from 'react-icons/fa';
import styles from './button.module.scss';

export const ButtonUp = () => {
	const [scrollPosition, setScrollPosition] = useState(0);
	const [showButton, setShowButton] = useState(false);
	const [isFooter, setIsFooter] = useState(false);
	const [lastScrollY, setLastScrollY] = useState(0);

	useEffect(() => {
		if (typeof window === 'undefined') return
		const handleScroll = () => {
			const currentScrollPosition = window.scrollY;
			const windowHeight = window.innerHeight;
			const documentHeight = document.documentElement.scrollHeight;

			setScrollPosition(currentScrollPosition);

			if (currentScrollPosition < lastScrollY && currentScrollPosition > 1000) {
				setShowButton(true);
			} else {
				setShowButton(false);
			}

			if (documentHeight - currentScrollPosition - windowHeight < 160) {
				setIsFooter(true);
			} else {
				setIsFooter(false);
			}

			setLastScrollY(currentScrollPosition);
		};

		window.addEventListener('scroll', handleScroll);

		return () => {
			window.removeEventListener('scroll', handleScroll);
		};
	}, [lastScrollY]);

	const onClickUp = () => {
		if (typeof window === 'undefined') return
		window.scrollTo({
			top: 0,
			left: 0,
			behavior: 'smooth'
		});
	};

	if (scrollPosition < 1000 || !showButton) return null;

	return (
		<div
			className={clsx(styles.wrapper, isFooter && styles.footer)}
			onClick={onClickUp}
		>
			<FaArrowUp />
		</div>
	);
};
