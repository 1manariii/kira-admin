import { useNavigate } from 'react-router';
import { ReferalNavBar } from 'widgets/main-landing/slices';
import { Button } from 'shared/ui/form/button';
import refImg1 from 'assets/Ref_Step_1.png';
import refImg2 from 'assets/Ref_Step_2.png';
import refImg3 from 'assets/Ref_Step_3.png';
import refImg4 from 'assets/Ref_Step_4.png';
import refImg5 from 'assets/Ref_Step_5.png';
import refImg6 from 'assets/Ref_Step_6.png';
import refImg7 from 'assets/Ref_Step_7.png';
import refImg8 from 'assets/Ref_Step_8.png';

import './InfoAndHelpPage.scss';
import { Referral1JSX, Referral2JSX, Referral3JSX } from 'shared/assets/svg/referral';
import { SmartLink } from 'shared/ui/smart-link';
import { CloseIconJSX } from 'shared/assets/svg/common';
import { useGetUser } from 'features/profile/api';
import { useReferralClientList } from 'features/referral/api';
import Cookies from 'js-cookie';

const InfoAndHelpLanding = () => {
    const { data: clientsData, isLoading, isError, error } = useReferralClientList();
    const navigate = useNavigate();
    const isAuthApp = Cookies.get('kira_access_token');
    const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, targetId: string) => {
        e.preventDefault();
        // Обновляем URL
        navigate(`#${targetId}`);
        // Прокручиваем к элементу
        const element = document.getElementById(targetId);
        if (element) {
            element.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    };

    return (
        <>
            <div className="info-and-help__wrapper">
                <ReferalNavBar countClientInitial={clientsData?.count}/>
                <div className='info-and-help__body container'>
                    <div className='info-and-help__nav'>
                        <ul className='info-and-help__nav-list'>
                            <li className='info-and-help__nav-item'>
                                <a href="#setting" onClick={(e) => handleAnchorClick(e, 'setting')}>
                                    Настройка реферальной ссылки
                                </a>
                            </li>
                            <li className='info-and-help__nav-item'>
                                <a href="#how_to_work" onClick={(e) => handleAnchorClick(e, 'how_to_work')}>
                                    Как работать с клиентами
                                </a>
                            </li>
                            <li className='info-and-help__nav-item'>
                                <a href="#tools" onClick={(e) => handleAnchorClick(e, 'tools')}>
                                    Инструменты
                                </a>
                            </li>
                            <li className='info-and-help__nav-item'>
                                <a
                                    href="#">
                                    Как вывести средства
                                </a>
                            </li>
                        </ul>
                        <div className='info-and-help__nav-manager'>
                            <div className='info-and-help__nav-manager-title__wrapper'>
                                <img alt="" />
                                <div className='info-and-help__nav-manager-title__body'>
                                    <h3 className='info-and-help__nav-manager-name'>Валентина Макарова</h3>
                                    <span className='info-and-help__nav-manager-description'>ваш личный менеджер партнёрской программы</span>
                                </div>
                            </div>
                            <div className='info-and-help__nav-manager-contacts'>
                                <div className='info-and-help__nav-manager-contacts__item'>
                                    <span className='info-and-help__nav-manager-phone'>+7 (927) 789 - 91 - 98</span>
                                    <span className='info-and-help__nav-manager-subphone'>Бесплатные звонки по всей России </span>
                                </div>
                                <div className='info-and-help__nav-manager-contacts__item'>
                                    <span className='info-and-help__nav-manager-email'>kirahelp@gmail.com</span>
                                    <span className='info-and-help__nav-manager-subemail'>Пишите на почту или оставьте сообщение </span>
                                </div>
                            </div>
                            <Button>Заказать звонок</Button>
                        </div>
                    </div>
                    <div className='info-and-help__content' id='setting'>
                        <div className='info-and-help__content-block'>
                            <h1 className='info-and-help__content-title'>Настройка реферальной ссылки</h1>
                            <div className='info-and-help__content-step-list'>
                                <div className='info-and-help__content-step'>
                                    <h2 className='info-and-help__content-step-title'><Referral1JSX /> Перейдите в раздел реферальной ссылки</h2>
                                    <p>В открывшемся меню необходимо завершить формирование ссылки, присвоив ей окончание и сохранить изменения. Изменить ссылку в дальнейшем будет нельзя.</p>
                                    <img src={refImg1} alt="" />
                                </div>
                                <div className='info-and-help__content-step'>
                                    <h2 className='info-and-help__content-step-title'><Referral2JSX /> Перейдите в раздел «Дополнительно»</h2>
                                    <p>Здесь вы можете автоматически генерировать промокод на скидку для клиентов, зарегистрировавшихся по ссылке. Выбирая значения, к ссылке подставляется цифра, соответствующая размеру скидки — без скидки, 5%  или 10%.</p>
                                    <img src={refImg2} alt="" />
                                    <p>Обратите внимание, что размер скидки формируется из вознаграждения партнера, и пользоваться этим постоянно — не выгодно. Используйте скидки только в тех случаях, когда продажу без скидки осуществить невозможно.</p>
                                    <p>Для удобства рекомендуем сохранить на компьютер все три вида ссылки и использовать их, в зависимости от обстоятельств.</p>
                                </div>
                            </div>
                        </div>

                        <div className='info-and-help__content-block' id='how_to_work'>
                            <h1 className='info-and-help__content-title'>Как работать с клиентами</h1>
                            <div className='info-and-help__content-step-list'>
                                <div className='info-and-help__content-step'>
                                    <h2 className='info-and-help__content-step-title'><Referral1JSX /> Перейдите в раздел реферальной ссылки</h2>
                                    <p>В открывшемся меню необходимо завершить формирование ссылки, присвоив ей окончание и сохранить изменения. Изменить ссылку в дальнейшем будет нельзя.</p>
                                    <img src={refImg1} alt="" />
                                </div>
                                <div className='info-and-help__content-step'>
                                    <h2 className='info-and-help__content-step-title'><Referral2JSX /> Перейдите в раздел «Дополнительно»</h2>
                                    <p>Для начала работы с клиентом, его необходимо зарегистрировать. Вы можете направить ему реферальную ссылку, по которой пользователь самостоятельно пройдет регистрацию, а можете зарегистрировать его вручную.</p>
                                    <p>Для этого перейдите в раздел <span>“Добавить клиента”</span></p>
                                    <p>В открывшемся меню необходимо заполнить все представленные поля:</p>
                                    <ul>
                                        <li>Имя и фамилию клиента</li>
                                        <li>Название компании - для физических лиц можно указать “Физическое лицо”</li>
                                        <li>Адрес электронной почты</li>
                                        <li>Контактный номер телефона</li>
                                        <li>Пароль</li>
                                    </ul>
                                    <p>Перед регистрацией Вы можете указать менеджеру Тендерплана на то, какие настройки требуется подготовить. Для этого установите соответствующую галочку и подробно опишите вид деятельности клиента и желаемые регионы работы. Это позволит на этапе регистрации получить максимально качественные поисковые запросы и пользователю будет комфортнее приступить к изучению возможностей программы.</p>
                                    <p>Когда всё готово - нажимаем кнопку <span>“Зарегистрировать”</span></p>
                                    <img src={refImg3} alt="" />
                                    <p>Пользователю будет создан личный кабинет, автоматически закрепленный за Вами.</p>
                                    <p>Если пользователь с указанным адресом электронной почты уже зарегистрирован в системе, Вы получите соответствующее уведомление на экране регистрации.</p>
                                    <p>В этом случае Вы всегда можете связаться с нашим представителем и уточнить текущее положение дел. Вполне вероятно, что клиент фигурировал ранее в какой-либо компании и не работает в Тендерплане сейчас. Мы сможем подготовить для такого клиента личный кабинет, назначить нужный адрес электронной почты и закрепить его за Вами для дальнейшей работы и получения вознаграждения.</p>
                                    <p>Вся дальнейшая работа с клиентом после регистрации проводится в разделе “Мои клиенты”</p>
                                    <p>Здесь собрана вся статистика по Вашим клиентам, сумма начисленного вознаграждения, общий доход с учетом поступлений и выводов на текущий момент, конверсия и сумма выведенных средств.</p>
                                    <p>Главным элементом является список Ваших клиентов.</p>
                                    <p>Используя фильтры, Вы можете выстроить список по:</p>
                                    <ul>
                                        <li>дате окончания срока действия лицензии на Тендерплан</li>
                                        <li>дате регистрации</li>
                                        <li>оставшимся дням доступа.</li>
                                    </ul>
                                    <p>Установив курсор мыши на определенного клиента, Вы можете развернуть блок контактной информации.</p>
                                    <p>Также реализована возможность менять графическое отображение со списка на крупные значки.</p>
                                    <p>Из кабинета партнера Вы можете перейти в кабинет клиента для создания и корректировки поисковых запросов или внесения каких либо иных правок.</p>
                                    <p>Существует два варианта перехода:</p>
                                    <ul>
                                        <li>Иконка <span>“ключа”</span> - воспользовавшись этой кнопкой, Вы перейдете в личный кабинет клиента и сможете управлять им. Создавать новые ключи, вносить правки в существующие настройки.</li>
                                        <li>Иконка <span>“глаза”</span> - воспользовавшись этой кнопкой, Вы перейдете в личный кабинет клиента, но не сможете управлять им и вносить изменения. Эта возможность позволяет более детально понять вопрос клиента в случае обращения, или визуально обнаружить ошибку в настройках. При этом Вы защищены от случайного и нежелательного внесения изменений в кабинет клиента.</li>
                                    </ul>
                                    <img src={refImg4} alt="" />
                                </div>
                            </div>
                        </div>

                        <div className='info-and-help__content-block' id='tools'>
                            <h1 className='info-and-help__content-title'>Инструменты</h1>
                            <p className='info-and-help__content-description'>В личном кабинете партнера существует блок готовых инструментов, позволяющих привлекать больше клиентов.</p>
                            <div className='info-and-help__content-step-list'>
                                <div className='info-and-help__content-step'>
                                    <h2 className='info-and-help__content-step-title'><Referral1JSX /> Форма регистрации</h2>
                                    <p>Это готовая форма в виде элемента сайта, Вы можете установить её на свои ресурсы и пользователи будут регистрироваться прямо у Вас.</p>
                                    <img src={refImg5} alt="" />
                                    <p>На сайте это может выглядеть следующим образом:</p>
                                    <img src={refImg6} alt="" />
                                </div>
                                <div className='info-and-help__content-step'>
                                    <h2 className='info-and-help__content-step-title'><Referral2JSX /> Рекламный баннер</h2>
                                    <p>Готовый баннер с Вашей реферальной ссылкой. Пользователи, перешедшие по ссылке, могут самостоятельно зарегистрироваться в Тендерплане и автоматически будут закреплены за Вами.</p>
                                    <img src={refImg7} alt="" />
                                </div>
                                <div className='info-and-help__content-step'>
                                    <h2 className='info-and-help__content-step-title'><Referral3JSX /> Форма поиска тендеров</h2>
                                    <p>Вы можете разместить поисковой фрагмент Тендерплана на своем ресурсе. Пользователи смогут указать свои критерии и сразу получить выдачу тендеров.</p>
                                    <p>Так вы существенно повысите лояльность клиентов и вероятность их регистрации!</p>
                                    <img src={refImg8} alt="" />
                                    <p>Вы всегда можете обратиться к нам за помощью в установке готовых инструментов на Ваш ресурс. Специалисты подключатся к Вам и встроят необходимый код.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {!isAuthApp && (
                <div className='profile-overlay fixed'>
                    <div className='profile-overlay-wrapper'>
                        <div className='profile-overlay-content'>
                            <p>
                                Необходимо
                                <SmartLink to='/login'> авторизоваться</SmartLink>
                            </p>
                        </div>
                        <div className='profile-overlay-close'>
                            <p>
                                <button onClick={() => navigate(-1)}>
                                    <CloseIconJSX />
                                </button>
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};


export default InfoAndHelpLanding;