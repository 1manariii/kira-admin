import clsx from 'clsx';
import { useState } from 'react';
import {
	cardPlatform1,
	cardPlatform2,
	cardPlatform3,
	cardPlatformHover1,
	cardPlatformHover2,
	cardPlatformHover3
} from '../../../../shared/assets/img/main';
import styles from '../../main.module.scss';

export const Platform = () => {
	const [hoverCard, setHoverCard] = useState<string | null>(null);
	const dataList = [
		{
			title: 'Совместная работа с проектами',
			items: [
				'Обсуждение закупок с коллегами',
				'Выгрузка списков выбранных товаров в excel',
				'Контроль работы руководителем'
			],
			img: cardPlatform1,
			imgHover: cardPlatformHover1
		},

		{
			title: 'Аналитические инструменты',
			items: [
				'Статистика запросов по товарам',
				'Анализ динамики цен',
				'Сравнительные таблицы'
			],
			img: cardPlatform2,
			imgHover: cardPlatformHover2
		},
		{
			title: 'Высокоэффективные инструменты для поиска',
			items: [
				'Умный поиск с расширенными фильтрами',
				'Сравнение цен в реальном времени',
				'Автоматическое обновление предложений'
			],
			img: cardPlatform3,
			imgHover: cardPlatformHover3
		}
	];
	return (
		<section className={clsx('container', styles.section)}>
			<div className={styles.rowTitle}>
				<h3 className={styles.title}>Возможности платформы</h3>
			</div>
			<div className={styles.two}>
				{dataList.map(v => {
					return (
						<div
							key={v.title}
							className={styles.card}
							onMouseMove={() => {
								setHoverCard(v.title);
							}}
							onMouseLeave={() => {
								setHoverCard(null);
							}}
						>
							<div className={styles.info}>
								<div className={styles.name}>{v.title}</div>
								<div className={styles.list}>
									{v.items?.map(item => {
										return (
											<div key={item} className={styles.item}>
												{item}
											</div>
										);
									})}
								</div>
							</div>
							<div className={styles.image}>
								<img src={v.title === hoverCard ? v.imgHover : v.img} />
							</div>
						</div>
					);
				})}
			</div>
		</section>
	);
};
