import 'assets/landing.scss';
import SuppliersServicesImg1 from 'assets/suppliers-services-img1.png';
import SuppliersServicesImg2 from 'assets/suppliers-services-img2.png';
import SuppliersServicesImg3 from 'assets/suppliers-services-img3.png';
import SuppliersServicesImg4 from 'assets/suppliers-services-img4.png';
import LandingPrice from '../../entities/buyers/landing-price';
import { useContext, useState } from 'react';
import CommonContext from '../../services/AuthContext';
import {
	partnerBanner,
	readyPartner,
	thinkingMan,
	world
} from '../../shared/assets/img/partner';
import {
	Features1PartnerJSX,
	Features2PartnerJSX,
	Features3PartnerJSX
} from '../../shared/assets/svg/partner';
import { useIsMobile } from '../../shared/hooks/useIsMobile';

const ForPartners = () => {
	const { authState } = useContext(CommonContext);

	const [isModalVisible, setModalVisible] = useState(false);

	const openModal = () => {
		setModalVisible(true);
	};

	const closeModal = () => {
		setModalVisible(false);
	};
	const { isMobile } = useIsMobile(1024);

	return (
		<>
			<section className='landing-banner'>
				<div className='container'>
					<div className='landing-banner__block'>
						<div className='landing-banner__info'>
							<h1>
								<span>Станьте агентом</span>
							</h1>
							<h2>международной платформы KIRA</h2>
							<p>
								KIRA – это современная B2B платформа, объединяющая поставщиков и
								покупателей по всему миру. Мы ищем надежных агентов в сфере
								международных поставок, готовых стать частью нашей глобальной
								сети.
							</p>
							<button type='button' onClick={openModal}>
								Стать агентом
							</button>
						</div>
						<div className='landing-banner__img'>
							<img src={partnerBanner} loading='lazy' alt='Поставщикам' />
						</div>
					</div>
				</div>
			</section>

			<section className='landing-section landing-section2'>
				<div className='container'>
					<div className='landing-section4__row'>
						<div className='landing-section4__img'>
							<img
								src={thinkingMan}
								loading='lazy'
								alt='Современное облачное решение'
							/>
						</div>
						<div className='landing-section4__info'>
							<h2>Описание проблемы и ее решениЕ</h2>
							<p>
								Мы обратили внимание на то что многие компании (ритейлеры,
								участники тендерных закупок и предприниматели в сфере
								интернет-торговли) сталкиваются с одними и теми же проблемами,
								либо как привезти товар из-за границы, либо как продать свой
								товар за границу. Для большинства это фактически нерешаемая
								задача, так как нет легких инструментов.
							</p>
							<p>
								Поэтому в сервисе KIRA был продуман инструмент по работе с
								партнерами (консалтинговые компании, перевозчики и компании
								оказывающие посреднические услуги). Партнер регистрируется на
								нашем сервисе, отмечает поставщиков с которыми он работает
								внутри своей страны и отмечает страны в которые он готов
								поставить товары этих поставщиков.
							</p>
							<p>
								<span className='strong'>Пример:</span> Компания Евразия трейд
								(зарегистрированная в России) оказывает посреднические услуги
								для поставки различных товаров в Казахстан. Зарегистрировавшись
								в сервисе KIRA и отметив что работает с поставщиком b2b.Lenta,
								начнет получать заказы (на услуги по своему профилю) от
								покупателей из Казахстана, которые хотят купить товары в
								b2b.Lenta.
							</p>
							{!isMobile && (
								<>
									<p className='strong'>
										Мы не просто так привели данный пример, это реальная
										потребность трех сторон:
									</p>
									<ul className='landing-list'>
										<li>
											У компания b2b.Lenta есть товары которые можно выгодно
											поставлять в Казахстан, но за-за сложностей организации
											логистики и большой нагрузки на административный блог
											отказываются от этого рынка
										</li>
										<li>
											Компания Евразия трейд оказывает посреднические услуги, но
											не знает как им получать регулярные заявки, без огромных
											вложений в рекламу.
										</li>
										<li>
											<p>
												Магазины в Казахстане хотят покупать товары в России (в
												частности b2b.Lenta) но из-за сложностей связанных с
												переводом средств и документальной волокиты не могут это
												сделать.
											</p>
										</li>
									</ul>
									<p className='strong'>
										Став агентом KIRA, Евразия трейд не только начинает получать
										регулярные заказы, но и решает проблемы других двух сторон.
									</p>
								</>
							)}
						</div>
					</div>
					{isMobile && (
						<div>
							<p className='strong'>
								Мы не просто так привели данный пример, это реальная потребность
								трех сторон:
							</p>
							<ul className='landing-list'>
								<li>
									У компания b2b.Lenta есть товары которые можно выгодно
									поставлять в Казахстан, но за-за сложностей организации
									логистики и большой нагрузки на административный блог
									отказываются от этого рынка
								</li>
								<li>
									Компания Евразия трейд оказывает посреднические услуги, но не
									знает как им получать регулярные заявки, без огромных вложений
									в рекламу.
								</li>
								<li>
									<p>
										Магазины в Казахстане хотят покупать товары в России (в
										частности b2b.Lenta) но из-за сложностей связанных с
										переводом средств и документальной волокиты не могут это
										сделать.
									</p>
								</li>
							</ul>
							<p className='strong'>
								Став агентом KIRA, Евразия трейд не только начинает получать
								регулярные заказы, но и решает проблемы других двух сторон.
							</p>
						</div>
					)}
				</div>
			</section>

			<section className='landing-section landing-section2'>
				<div className='container'>
					<div className='landing-title'>
						<h2>Что вы получаете, становясь нашим агентом?</h2>
					</div>
					<div className='landing-section2__list'>
						<div className='landing-section2-item'>
							<div className='landing-section2-item__icon'>
								<span>
									<svg width="46" height="46" viewBox="0 0 46 46" fill="none" xmlns="http://www.w3.org/2000/svg">
										<path d="M41.5189 16.7129C35.7501 20.4626 32.8657 22.3375 29.8249 23.2823C25.3802 24.6632 20.6212 24.6632 16.1765 23.2823C13.1357 22.3375 10.2513 20.4626 4.48242 16.7129" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
										<path d="M15.334 21.0835V24.9168" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
										<path d="M30.666 21.0835V24.9168" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
										<path d="M17.5762 7.66683C18.3655 5.43354 20.4954 3.8335 22.999 3.8335C25.5026 3.8335 27.6324 5.43354 28.4218 7.66683" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
										<path d="M42.1673 26.8333C42.1673 19.6051 42.1673 15.991 39.9218 13.7455C38.4836 12.3073 36.484 11.7903 33.3331 11.6044C31.5643 11.5 29.4327 11.5 26.834 11.5H19.1673C16.5686 11.5 14.437 11.5 12.6682 11.6044C9.51726 11.7903 7.51768 12.3073 6.0795 13.7455C3.83398 15.991 3.83398 19.6051 3.83398 26.8333C3.83398 34.0615 3.83398 37.6756 6.0795 39.9211C8.32501 42.1667 11.9391 42.1667 19.1673 42.1667H26.834C34.0622 42.1667 37.6763 42.1667 39.9218 39.9211C41.1737 38.6692 41.7277 36.9919 41.9728 34.5" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
									</svg>
								</span>
							</div>
							<div className='landing-section2-item__title'>
								Заказы на оказание услуг
							</div>
							<div className='landing-section2-item__text'>
								<ul className='landing-list'>
									<li>Международные поставки</li>
									<li>Организация закупок</li>
									<li>Содействие в логистике и доставке</li>
									<li>Оказание финансовых услуг клиентам</li>
								</ul>
							</div>
						</div>
						<div className='landing-section2-item'>
							<div className='landing-section2-item__icon'>
								<span>
									<svg width="46" height="46" viewBox="0 0 46 46" fill="none" xmlns="http://www.w3.org/2000/svg">
										<path d="M17.25 25.6835L20.5357 28.7502L28.75 21.0835" stroke="white" strokeWidth="2.5" strokeLinecap="round" stroke-linejoin="round" />
										<path d="M40.25 30.6671C40.25 36.0882 40.25 38.7988 38.5659 40.4829C36.8817 42.1671 34.1712 42.1671 28.75 42.1671H17.25C11.8288 42.1671 9.11827 42.1671 7.43414 40.4829C5.75 38.7988 5.75 36.0882 5.75 30.6671V24.9171M30.6667 7.67041C34.8355 7.69362 37.0931 7.87848 38.5659 9.35122C40.25 11.0354 40.25 13.7459 40.25 19.1671V23.0004M15.3333 7.67041C11.1645 7.69362 8.90687 7.87848 7.43414 9.35122C5.96145 10.8239 5.77655 13.0815 5.75333 17.25" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
										<path d="M15.334 6.7085C15.334 5.12068 16.6212 3.8335 18.209 3.8335H27.7923C29.3801 3.8335 30.6673 5.12068 30.6673 6.7085V8.62516C30.6673 10.213 29.3801 11.5002 27.7923 11.5002H18.209C16.6212 11.5002 15.334 10.213 15.334 8.62516V6.7085Z" stroke="white" strokeWidth="2.5" />
									</svg>
								</span>
							</div>
							<div className='landing-section2-item__title'>
								Выгодные условия сотрудничества
							</div>
							<div className='landing-section2-item__text'>
								<ul className='landing-list'>
									<li>Стабильный доход от посреднических услуг</li>
									<li>Доступ к базе проверенных поставщиков</li>
									<li>Приоритетная поддержка от команды KIRA</li>
									<li>Возможность масштабирования бизнеса</li>
								</ul>
							</div>
						</div>
						<div className='landing-section2-item'>
							<div className='landing-section2-item__icon'>
								<span>
									<svg width="46" height="46" viewBox="0 0 46 46" fill="none" xmlns="http://www.w3.org/2000/svg">
										<path d="M18.207 23.7665L20.9451 26.8332L27.7904 19.1665" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" stroke-linejoin="round" />
										<path d="M5.75 19.9654C5.75 13.8367 5.75 10.7724 6.47357 9.74145C7.19714 8.71053 10.0785 7.72425 15.8411 5.75168L16.939 5.37587C19.9429 4.34762 21.4448 3.8335 23 3.8335C24.5552 3.8335 26.0571 4.34762 29.061 5.37587L30.1589 5.75168C35.9215 7.72425 38.8029 8.71053 39.5264 9.74145C40.25 10.7724 40.25 13.8367 40.25 19.9654C40.25 20.8912 40.25 21.895 40.25 22.9836C40.25 27.7848 38.6462 31.488 36.4167 34.3164M6.11961 26.8335C7.76299 35.0721 14.5215 39.3165 18.9722 41.2608C20.355 41.8648 21.0464 42.1668 23 42.1668C24.9536 42.1668 25.645 41.8648 27.0278 41.2608C28.1359 40.7767 29.387 40.1501 30.6667 39.3547" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
									</svg>
								</span>
							</div>
							<div className='landing-section2-item__title'>
								Технологическая поддержка
							</div>
							<div className='landing-section2-item__text'>
								<ul className='landing-list'>
									<li>Личный кабинет для управления заявками</li>
									<li>Автоматизированная система отслеживания</li>
									<li>Аналитические инструменты (в разработке)</li>
									<li>Доступ к платформе через бот в телеграмм</li>
								</ul>
							</div>
						</div>
					</div>
				</div>
			</section>

			<section className='landing-section landing-section-partner'>
				<div className='container'>
					<div className='landing-title'>
						<h2>Требования к агентам</h2>
					</div>
					<div className='landing-section3__list'>
						<div className='landing-section3-item'>
							<div className='landing-section3-item__img'>
								<img
									src={SuppliersServicesImg1}
									loading='lazy'
									alt='Поиск новых поставщиков и агентов'
								/>
							</div>
							<div className='landing-section3-item__text'>
								Опыт работы в международной торговле
							</div>
						</div>
						<div className='landing-section3-item'>
							<div className='landing-section3-item__img'>
								<img
									src={SuppliersServicesImg2}
									loading='lazy'
									alt='Актуальная информация'
								/>
							</div>
							<div className='landing-section3-item__text'>
								Знание особенностей таможенного законодательства
							</div>
						</div>
						<div className='landing-section3-item'>
							<div className='landing-section3-item__img'>
								<img
									src={SuppliersServicesImg3}
									loading='lazy'
									alt='Возможность провести одноразовую сделку'
								/>
							</div>
							<div className='landing-section3-item__text'>
								Наличие необходимых лицензий (при необходимости)
							</div>
						</div>
						<div className='landing-section3-item'>
							<div className='landing-section3-item__img'>
								<img
									src={SuppliersServicesImg4}
									loading='lazy'
									alt='Увеличивается скорость принятия решений'
								/>
							</div>
							<div className='landing-section3-item__text'>
								Хорошая репутация и заслуженное доверие на рынке
							</div>
						</div>
					</div>
				</div>
			</section>
			<section className='landing-section landing-section-partner'>
				<div className='container'>
					<div className='landing-title'>
						<h2>Как стать агентом?</h2>
					</div>
					<div className='landing-section3__list landing-section-partner_grid'>
						<div className='landing-section-partner_grid-item'>
							<div className='landing-section-partner_grid-item__img'>1</div>
							<div className='landing-section-partner_grid-item__text'>
								Заполните заявку в личном кабинете
							</div>
						</div>
						<div className='landing-section-partner_grid-item'>
							<div className='landing-section-partner_grid-item__img'>2</div>
							<div className='landing-section-partner_grid-item__text'>
								Дождитесь ответа о получении верификации
							</div>
						</div>
						<div className='landing-section-partner_grid-item'>
							<div className='landing-section-partner_grid-item__img'>3</div>
							<div className='landing-section-partner_grid-item__text'>
								Подключите тариф, оплатив необходимый период
							</div>
						</div>
						<div className='landing-section-partner_grid-item'>
							<div>
								<div className='landing-section-partner_grid-item__text'>
									Поздравляем, готово!
								</div>
								<span>Начните работу с платформой</span>
							</div>

							<div className='landing-section-partner_grid-item__img-absolute'>
								<img
									src={readyPartner}
									loading='lazy'
									alt='Актуальная информация'
								/>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* <section className='banner-support landing-support'>
				<div className='container'>
					<div className='banner-support__block'>
						<div className='blob blob1'>
							<img src={blob1} loading='lazy' alt='image' />
						</div>
						<div className='blob blob2'>
							<img src={blob2} loading='lazy' alt='image' />
						</div>
						<div className='blob blob3'>
							<img src={blob3} loading='lazy' alt='image' />
						</div>
						<h2>
							Начните получать новых клиентов <br /> прямо сейчас
						</h2>
						<div className='banner-support__btn'>
							<Link to={authState ? '/account/profile' : '/register/'}>
								Зарегистрироваться
							</Link>
						</div>
					</div>
				</div>
			</section> */}

			<section className='landing-support landing-section'>
				<div className='container'>
					<div className='landing-banner__block'>
						<div className='landing-banner__info'>
							<div className='landing-title-report'>
								<h1>
									Начните свой путь <br />к международному успеху!
								</h1>
							</div>
							<p>
								Присоединяйтесь к команде KIRA и станьте частью динамично
								развивающейся международной торговой платформы. Мы предоставляем
								все необходимые инструменты для успешного развития вашего
								бизнеса.
							</p>
							<p>
								<strong>Готовы начать?</strong>
							</p>
							<p>
								Заполните форму ниже, и наши специалисты свяжутся с вами в
								течение 24 часов.:
							</p>
							<button type='button' onClick={openModal}>
								Стать агентом
							</button>
						</div>
						<div className='landing-banner__img'>
							<img src={world} loading='lazy' alt='Поставщикам' />
						</div>
					</div>
				</div>
			</section>

			<LandingPrice isOpen={isModalVisible} onClose={closeModal} />
		</>
	);
};

export default ForPartners;
