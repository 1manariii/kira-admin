import './MainLanding.scss';
import { FC } from 'react';
import { TrashIcon } from 'assets/search-bar-icons/TrashIcon';
import { PiPlusCircleDuotone } from 'react-icons/pi';
import { FaPencil } from 'react-icons/fa6';

const MainLanding: FC = () => {
	return (
		<div className="main-landing__history">
			<h2 className="main-landing__history-title">Последние действия</h2>

			<section className="main-landing__history-section">
				<h3 className="main-landing__history-section-title">Мои действия</h3>
				<ul className="main-landing__history-items">
					<li className="main-landing__history-item">
						<span className="main-landing__history-item-action main-landing__history-item-action--create">
							<PiPlusCircleDuotone /> {/* ваша иконка "+" */}
						</span>
						<div className="main-landing__history-item-meta">
							<span>sangishievt@gmail.com</span>
							<p>Создан пользователь</p>
						</div>
						<time className="main-landing__history-item-time" dateTime="2025-06-15T10:30:00Z">
							15 июня, 10:30
						</time>
					</li>

					<li className="main-landing__history-item">
						<span className="main-landing__history-item-action main-landing__history-item-action--update">
							<FaPencil /> {/* карандаш */}
						</span>
						<div className="main-landing__history-item-meta">
							<span>ООО «Ромашка»</span>
							<p>Обновлён профиль компании</p>
						</div>
						<time className="main-landing__history-item-time" dateTime="2025-06-14T16:45:00Z">
							14 июня, 16:45
						</time>
					</li>

					<li className="main-landing__history-item">
						<span className="main-landing__history-item-action main-landing__history-item-action--delete">
							<TrashIcon /> {/* корзина */}
						</span>
						<div className="main-landing__history-item-meta">
							<span>product-123</span>
							<p>Удалён товар</p>
						</div>
						<time className="main-landing__history-item-time" dateTime="2025-06-13T09:12:00Z">
							13 июня, 09:12
						</time>
					</li>
				</ul>
			</section>
		</div>
	);
};

export default MainLanding;