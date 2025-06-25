import { FC, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { URL_SITE } from '../../../shared/constants/constants';

interface IProps {
	title?: string;
	data?: any[];
}

export const ListPartners: FC<IProps> = ({ data, title }) => {
	const [showAll, setShowAll] = useState(false);
	const [visibleCount, setVisibleCount] = useState(data?.length || 0);
	const listRef = useRef<HTMLUListElement>(null);

	useEffect(() => {
		const calculateVisibleItems = () => {
			if (!listRef.current || !data?.length) return;

			const list = listRef.current;
			const items = Array.from(list.children) as HTMLElement[];
			const listWidth = list.offsetWidth;

			let totalWidth = 0;
			let count = 0;

			// Получаем стили списка для учета gap/margin
			const listStyle = window.getComputedStyle(list);
			const gap = parseInt(listStyle.gap) || 0;

			for (const item of items) {
				const itemStyle = window.getComputedStyle(item);
				const itemWidth =
					item.offsetWidth +
					parseInt(itemStyle.marginLeft) +
					parseInt(itemStyle.marginRight);

				// Учитываем gap после первого элемента
				const additionalWidth = count > 0 ? gap : 0;

				if (totalWidth + additionalWidth + itemWidth <= listWidth) {
					totalWidth += additionalWidth + itemWidth;
					count++;
				} else {
					break;
				}
			}

			setVisibleCount(count > 0 ? count : data.length); // Если не помещается ни один - показываем все
		};

		// Добавляем задержку для корректного расчета после рендера
		const timer = setTimeout(calculateVisibleItems, 100);

		window.addEventListener('resize', calculateVisibleItems);
		return () => {
			clearTimeout(timer);
			window.removeEventListener('resize', calculateVisibleItems);
		};
	}, [data]);

	if (!data?.length) return null;

	const itemsToShow = showAll ? data : data.slice(0, visibleCount);
	const canToggle = data.length > visibleCount;

	return (
		<div className='supplier-partner'>
			{title && <p>{title}</p>}
			<ul className='supplier-partner__list' ref={listRef}>
				{itemsToShow.map(item => (
					<li key={item?.name} className='supplier-partner__item'>
						{item?.logo ? (
							<>
								{item.slug ? (
									<img
										loading='lazy'
										alt={item?.name}
										src={`${URL_SITE}/${item?.logo}`}
										className='supplier-partner__logo'
									/>
								) : (
									<Link to={`/suppliers/${item.slug}/`}>
										<img
											loading='lazy'
											alt={item?.name}
											src={`${URL_SITE}/${item?.logo}`}
											className='supplier-partner__logo'
										/>
									</Link>
								)}
							</>
						) : (
							<Link
								to={`/suppliers/${item.name}/`}
								className='supplier-partner__link'
							>
								{item.name}
							</Link>
						)}
					</li>
				))}
			</ul>
			{canToggle && (
				<div
					className='supplier-partner__toggle-wrapper'
				>
					<div
						className='supplier-partner__toggle'
						onClick={() => setShowAll(!showAll)}
					>
						{showAll ? 'Скрыть' : `Показать ещё +${data.length - visibleCount}`}
					</div>
				</div>
			)}
		</div>
	);
};
