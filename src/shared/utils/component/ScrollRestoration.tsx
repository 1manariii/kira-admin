import { useEffect, useRef } from 'react';

export const ScrollRestoration = () => {
	const scrollRef = useRef<number>(0);

	useEffect(() => {
		if (typeof window === 'undefined') return
		const handleScroll = () => {
			scrollRef.current = window.scrollY;
		};

		window.addEventListener('scroll', handleScroll);

		return () => {
			if (!location.pathname.includes('/suppliers/')) {
				localStorage.removeItem('scrollPosition');
			} else {
				localStorage.setItem('scrollPosition', scrollRef.current.toString());
			}
			window.removeEventListener('scroll', handleScroll);
		};
	}, []);

	useEffect(() => {
		const savedScrollPosition = localStorage.getItem('scrollPosition');
		setTimeout(() => {
			if (savedScrollPosition) {
				if (typeof window === 'undefined') return
				window.scrollTo({
					top: parseInt(savedScrollPosition, 10),
					behavior: 'smooth'
				});
			}
		}, 0);
	}, []);

	return null;
};
