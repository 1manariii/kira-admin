import { useNavigate } from 'react-router';
import { ReferalNavBar } from 'widgets/main-landing/slices';
import { Button } from 'shared/ui/form/button';
import refImg1 from 'assets/Ref_Step_1.png';
import refImg2 from 'assets/Ref_Step_2.png';
import refImg3 from 'assets/Ref_Step_3.png';
import refImg4 from 'assets/Ref_Step_4.png';

import './InfoAndHelpPage.scss';
import { Referral1JSX, Referral2JSX, Referral3JSX } from 'shared/assets/svg/referral';
import { SmartLink } from 'shared/ui/smart-link';
import { CloseIconJSX } from 'shared/assets/svg/common';
import Cookies from 'js-cookie';
import 'widgets/user-profile/navigation/ProfileNav.scss'

const InfoAndHelpLanding = () => {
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
                <ReferalNavBar />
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
                                    Формирование реферальной ссылки
                                </a>
                            </li>
                            <li className='info-and-help__nav-item'>
                                <a href="#tools" onClick={(e) => handleAnchorClick(e, 'tools')}>
                                    Регистрация клиента
                                </a>
                            </li>
                            <li className='info-and-help__nav-item'>
                                <a
                                    href="#">
                                    Как вывести средства?
                                </a>
                            </li>
                        </ul>
                    </div>
                    <div className='info-and-help__content' id='setting'>
                        <div className='info-and-help__content-block'>
                            <h1 className='info-and-help__content-title'>Настройка реферальной ссылки</h1>
                            <div className='info-and-help__content-step-list'>
                                <div className='info-and-help__content-step'>
                                    <h2 className='info-and-help__content-step-title'><Referral1JSX /> Формирование реферальной ссылки</h2>
                                    <p>Выберите пункт меню Реферальная ссылка. Во всплывающем окне вы увидите свою реферальную ссылку, которая автоматически будет скопирована в буфер обмена и вы сможете отправить ее клиенту.</p>
                                    <img src={refImg1} alt="" />
                                </div>
                            </div>
                        </div>

                        <div className='info-and-help__content-block' id='how_to_work'>
                            <h1 className='info-and-help__content-title'>Регистрация клиента</h1>
                            <div className='info-and-help__content-step-list'>
                                <div className='info-and-help__content-step'>
                                    <h2 className='info-and-help__content-step-title'><Referral1JSX /> Для начала работы с клиентом, его необходимо зарегистрировать.</h2>
                                    <p>Вы можете направить ему реферальную ссылку, по которой пользователь самостоятельно пройдет регистрацию, а можете зарегистрировать его вручную в разделе Мои клиенты - Добавить клиента</p>
                                    <img src={refImg2} alt="" />
                                </div>
                                <div className='info-and-help__content-step'>
                                    <h2 className='info-and-help__content-step-title'><Referral2JSX /> В открывшемся меню необходимо заполнить все представленные поля:</h2>

                                    <ul>
                                        <li>Имя и фамилию клиента</li>
                                        <li>Адрес электронной почты</li>
                                        <li>Контактный номер телефона</li>
                                    </ul>
                                    <p>Когда всё готово - нажимаем кнопку <span>“Зарегистрировать”.</span></p>
                                    <p>Клиенту на почту будут направлены данные для входа в личный кабинет и временный пароль.</p>
                                    <img src={refImg3} alt="" />
                                    <p>Пользователю будет создан личный кабинет, автоматически закрепленный за Вами.</p>
                                    <p>Если пользователь с указанным адресом электронной почты уже зарегистрирован в системе, Вы получите соответствующее уведомление на экране регистрации.</p>
                                    <p>В этом случае Вы всегда можете связаться с нашим представителем и уточнить текущее положение дел. Вполне вероятно, что клиент фигурировал ранее в какой-либо компании и не работает в Kira.pw сейчас. Мы сможем подготовить для такого клиента личный кабинет, назначить нужный адрес электронной почты и закрепить его за Вами для дальнейшей работы и получения вознаграждения.</p>
                                    <p>Вся дальнейшая работа с клиентом после регистрации проводится в разделе <span>“Мои клиенты”</span></p>
                                    <p>Здесь собрана вся статистика по Вашим клиентам, сумма начисленного вознаграждения, общий доход с учетом поступлений и выводов на текущий момент, конверсия и сумма выведенных средств.</p>
                                    <p>Главным элементом является список Ваших клиентов.</p>
                                    <p>Используя фильтры, Вы можете выстроить список по:</p>
                                    <ul>
                                        <li>дате окончания срока действия лицензии на Kira.pw</li>
                                        <li>дате регистрации</li>
                                        <li>оплаченной сумме</li>
                                    </ul>
                                    <p>Также реализована возможность менять графическое отображение со списка на крупные значки.</p>
                                </div>
                            </div>
                        </div>

                        <div className='info-and-help__content-block' id='tools'>
                            <h1 className='info-and-help__content-title'>Как вывести средства?</h1>
                            <p className='info-and-help__content-description'>Доступную сумму для вывода Вы можете посмотреть на страницах Аналитика или Мои клиенты в графе Баланс.</p>
                            <div className='info-and-help__content-step-list'>
                                <div className='info-and-help__content-step'>
                                    <h2 className='info-and-help__content-step-title'><Referral1JSX /> Для оформления заявки на вывод средств Вам необходимо нажать на кнопку Вывести средства в правом верхнем углу страницы.</h2>
                                    <p>Во всплывающем окне введите сумму для вывода, ваши контактные данные и нажмите Отправить запрос.</p>
                                    <img src={refImg4} alt="" />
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