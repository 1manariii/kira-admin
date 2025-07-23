import { countryList, iconsList, newCompanyList } from '../../../../shared/assets/img/main';
import styles from '../../main.module.scss';
import './carousel.scss';

export const BaseSupplier = () => {
	return (
		<div className={styles.section}>
			<div className={styles.wrapperFull}>
				<div className={styles.wrapperInfo}>
					<div className={styles.mainInfo}>
						<div className={styles.name}>
							Доступ к международной базе поставщиков
						</div>
						<p>
							Получите доступ к широкой сети проверенных поставщиков со всего
							мира. Находите надежных агентов, сравнивайте предложения и
							заключайте выгодные сделки в удобном формате.
						</p>
					</div>
					<div className={styles.secondInfo}>
						<div className={styles.secondList}>
							<div className={styles.item}>
								<div className={styles.name}>
									<b>200+</b> проверенных компаний
								</div>
								<div className={`${styles.list} carousel-container`}>
									<div className='carousel-track'>
										<img src={newCompanyList} />
										<img src={newCompanyList} />
									</div>
								</div>
							</div>
							{/* <div className={styles.item}>
								<div className={styles.name}>
									Агентская сеть в <b>120+</b> странах
								</div>
								<div className={`${styles.list} carousel-container`}>
									<div className='carousel-track'>
										<img src={countryList} />
										<img src={countryList} />
									</div>
								</div>
							</div> */}
							<div className={styles.item}>
								<div className={styles.name}>
									Свыше
									<b> 2 000 000</b> товаров в каталоге
								</div>
								<div className={`${styles.list} carousel-container`}>
									<div className='carousel-track'>
										<img src={iconsList} />
										<img src={iconsList} />
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};
