import { FC } from 'react';
import { TSupplier } from '../../../shared/services/types';

interface IProps {
	data: TSupplier.DataDetail;
}

export const DistributorInfo: FC<IProps> = ({ data }) => {
	return (
		<div className='partner-questionnaire'>
			<div className='container'>
				<div className='partner-questionnaire__row'>
					<div className='partner-questionnaire__list'>
						<div className='partner-questionnaire-item'>
							<p>
								<strong>Статус юр. лица:</strong> Действующий
							</p>
						</div>
						<div className='partner-questionnaire-item'>
							<p>
								<strong>Максимальная наценка:</strong> 10%
							</p>
							<div className='partner-questionnaire-item__sup'>
								<p>
									Это комиссия партнера за выкуп, в нее не входит оплата
									доставки
								</p>
							</div>
						</div>
						<div className='partner-questionnaire-item'>
							<p>
								<strong>Общение</strong>
							</p>
							<div className='partner-questionnaire-item__sup'>
								<ul>
									<li>
										<strong>Переписка:</strong> Русский / Английский
									</li>
									<li>
										<strong>Разговор:</strong> Русский
									</li>
									<li>
										<strong>Доставляет товары:</strong>С таможней и без
									</li>
								</ul>
							</div>
						</div>
						<div className='partner-questionnaire-item'>
							<p>
								<strong>Доставляет товары:</strong>С таможней и без
							</p>
						</div>
					</div>

					<div className='partner-questionnaire__list'>
						<div className='partner-questionnaire-item documentation'>
							<p>
								<strong>Документы</strong>
							</p>
							<div className='partner-questionnaire-item__sup'>
								<ul>
									<li>
										<strong>Образец договора на поставку (Местный):</strong>{' '}
										Есть
									</li>
									<li>
										<strong>Образец договора на поставку (В "страну"):</strong>{' '}
										Есть
									</li>
									<li>
										<strong>Валютный контракт, Образец:</strong> Есть
									</li>
									<li>
										<strong>Образец валютного счета:</strong> Есть
									</li>
									<li>
										<strong>Образцы документов для таможни:</strong> Есть
									</li>
								</ul>
							</div>
						</div>
						<div className='partner-questionnaire-item'>
							<p>
								<strong>Сервисный центр:</strong> г. Москва
							</p>
						</div>
					</div>

					<div className='partner-questionnaire-item competencies'>
						<p>
							<strong>Компетенции</strong>
						</p>

						<div className='partner-questionnaire-item__sup-row'>
							<div className='partner-questionnaire-item__sup'>
								<p>
									<strong>Бренды:</strong>
								</p>
								<table>
									<tr>
										<td>
											<strong>ASUS</strong>
										</td>
										<td>Gold Partner</td>
									</tr>
									<tr>
										<td>
											<strong>DELL</strong>
										</td>
										<td>Silver Partner</td>
									</tr>
									<tr>
										<td>
											<strong>HP</strong>
										</td>
										<td>Зарегистрированный агент</td>
									</tr>
									<tr>
										<td>
											<strong>Microsoft</strong>
										</td>
										<td>MSDN Partner</td>
									</tr>
								</table>
							</div>

							<div className='partner-questionnaire-item__sup'>
								<p>
									<strong>Служба доставки:</strong>
								</p>
								<table>
									<tr>
										<td>
											<strong>СДЭК</strong>
										</td>
										<td>Договор</td>
									</tr>
									<tr>
										<td>
											<strong>ПЭК</strong>
										</td>
										<td>Договор</td>
									</tr>
									<tr>
										<td>
											<strong>MSE</strong>
										</td>
										<td>Договор</td>
									</tr>
								</table>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};
