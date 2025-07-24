import clsx from 'clsx';
import { useNavigate } from 'react-router';
import { cardPlatform1, mainBanner, toWork } from '../../shared/assets/img/main';
import { Button } from '../../shared/ui/form/button';
import styles from './main.module.scss';
import {
	BaseSupplier,
	ConnectMe,
	Partners,
	TariffFirst,
	ServicesKira,
	WhoUsePlatform
} from './slices';
import { WhyKira } from './slices/why-kira';
import Cookies from 'js-cookie';
import { redirectSubDomain } from '../../shared/utils/redirectSubDomain';

const features = [
	{
		id: 1,
		title: 'Удобный поиск',
		description: 'Быстрый поиск нужных товаров и услуг',
		image: cardPlatform1
	},
	{
		id: 2,
		title: 'Выберите нужные данные для работы',
		description: 'Настройте отображение информации под свои задачи'
	},
	{
		id: 3,
		title: 'Сортируйте результаты с помощью фильтров',
		description: 'Гибкие фильтры для быстрого поиска'
	},
	{
		id: 4,
		title: 'Добавляйте товары в проект',
		description: 'Создавайте проекты из подобранных товаров'
	},
	{
		id: 5,
		title: 'Общайтесь с коллегами',
		description: 'Делитесь результатами работы с командой'
	},
	{
		id: 6,
		title: 'Создайте коммерческое предложение',
		description: 'Автоматическое формирование КП на основе выбранных товаров'
	}
];

const MainLanding = () => {
	const navigate = useNavigate();
	const token = Cookies.get('kira_access_token');

	const onClick = () => {
		if (token) {
			navigate('/account/tariffs')
		} else {
			redirectSubDomain()
		}
	}
	return (
		<div className={clsx(styles.wrapper)}>
			<div className={styles.firstWrapper}>
				<div className={clsx('container', styles.first)}>
					<div className={styles.left}>
						<div className={styles.title}>
							Откройте для себя <span>безграничные возможности </span>
							международной торговли
						</div>
						<h1 style={{ color: '#f9f9fb', fontSize: '8px' }}>
							B2B маркетплейс - портал поставщиков и производителей
						</h1>
						<p className={styles.description}>
							KIRA — это B2B-маркетплейс, объединяющий производителей и дистрибьюторов в одном месте. <br />
							<span className={styles.mainText}>- Актуальная информация о складских остатках, ценах и транзитах</span> <br />
							<span className={styles.subText}>* Обновляется каждые 4 часа</span> <br />
							<span className={styles.mainText}>- Возможность формировать КП прямо из поиска</span><br />
							<span className={styles.subText}>* Создавайте проекты и формируйте списки товаров</span><br />
							<span className={styles.mainText}>- Открытый доступ ко всем контактам поставщиков</span><br />
							<span className={styles.subText}>* В карточку поставщика, вы получите полную информацию</span><br />
							<span className={styles.mainText}>- Есть возможность интегрировать агентов для ВЭД и международной логистики</span><br />
							<span className={styles.subText}>* Подробности уточняйте у наших менеджеров</span><br />
							<span className={styles.subText}>* Обращаем ваше внимание что KIRA не принимает платежи через сервис и не оказывает логистические услуги.</span>
						</p>
						<div className={styles.button}>
							<Button onClick={onClick}>Попробовать бесплатно</Button>
							<div className={styles.info}>
								<span>28 дней</span>
								<br />
								на пробный период
							</div>
						</div>
					</div>
					<div className={styles.right}>
						<img src={mainBanner} />
					</div>
				</div>
			</div>
			{/* <Platform /> */}
			{/* <section className={clsx('container', styles.section)}>
				<div className={styles.rowTitleLeft}>
					<h3 className={styles.titleLeft}>Инструменты для работы</h3>
				</div>
				<img src={toWork} alt='Как это работает' className={styles.fullWidthImage} />
			</section> */}
			<WhyKira />
			<BaseSupplier />
			<ServicesKira />
			<WhoUsePlatform />
			<TariffFirst isMainPage={true} />
			<Partners />
			<ConnectMe />
		</div>
	);
};


export default MainLanding;