import { useNavigate } from 'react-router';
import { CartJSX, CaseJSX, SettingsJSX } from '../../../../shared/assets/svg/main/icons';
import { Button } from '../../../../shared/ui/form/button';
import styles from '../../main.module.scss';

export const WhoUsePlatform = () => {
	const navigate = useNavigate();
	const onClick = () => {
		navigate('/account/tariffs');
	};
	const dataList = [
		{
			icon: <CartJSX />,
			title: 'Для закупщиков',
			items: ['Быстрый поиск поставщиков', 'Сравнение цен', 'Контроль сроков']
		},
		{
			icon: <SettingsJSX />,
			title: 'Для менеджеров проектов',
			items: ['Полная прозрачность процессов', 'Контроль бюджета', 'Отчетность']
		},
		{
			icon: <CaseJSX />,
			title: 'Для руководителей',
			items: ['Мониторинг проектов', 'Принятие решений', 'Оптимизация затрат']
		}
	];
	return (
		<div className={styles.section}>
			<div className={styles.wrapperFull}>
				<div className={styles.wrapperInfo}>
					<div className={styles.mainInfo}>
						<div className={styles.name}>
							Кому будет полезна наша платформа?
						</div>
						<p>
							Независимо от вашей роли, <span>KIRA</span> поможет вам сэкономить
							время, снизить риски и вывести бизнес на новый уровень.
						</p>

						<div className={styles.actions}>
							<Button mode='landing' onClick={onClick}>
								Хочу попробовать!
							</Button>
							<div className={styles.infoActions}>
								<b>28 дней</b> <br />
								на пробный период
							</div>
						</div>
					</div>
					<div className={styles.secondBenefits}>
						<div className={styles.secondList}>
							{dataList.map(item => {
								return (
									<div key={item.title} className={styles.item}>
										<div className={styles.icon}>{item.icon}</div>
										<div className={styles.info}>
											<div className={styles.name}>{item.title}</div>
											<div className={styles.list}>
												{item.items.map(v => (
													<div key={v} className={styles.listItem}>
														{v}
													</div>
												))}
											</div>
										</div>
									</div>
								);
							})}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};
