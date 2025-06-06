import 'assets/landing.scss'
import blob1 from 'assets/suppliers-blob1.svg'
import blob2 from 'assets/suppliers-blob2.svg'
import blob3 from 'assets/suppliers-blob3.svg'
import LandingPrice from '../../entities/buyers/landing-price'
import { useContext, useState } from 'react'
import CommonContext from '../../services/AuthContext'
import { cloud1, cloud2, cloud3 } from '../../shared/assets/img/partner'
import {
  mainVpn,
  vpnUser1,
  vpnUser2,
  vpnUser3,
  vpnUser4,
  vpnUserGroup1,
  vpnUserGroup2,
} from '../../shared/assets/img/vpn'
import {
  AndroidJSX,
  IosJSX,
  LinuxJSX,
  MacOsJSX,
  VpnFeature1JSX,
  VpnFeature2JSX,
  VpnFeature3JSX,
  VpnFeature4JSX,
  VpnFeature5JSX,
  WindowsJSX,
} from '../../shared/assets/svg/vpn'
import { useValueCurrency } from '../../shared/hooks'
import { useIsMobile } from '../../shared/hooks/useIsMobile'

const VpnLanding = () => {
  const { authState } = useContext(CommonContext)
  const { getCurrencyCounty, currency } = useValueCurrency(false, 0)

  const [isModalVisible, setModalVisible] = useState(false)

  const openModal = () => {
    setModalVisible(true)
  }

  const closeModal = () => {
    setModalVisible(false)
  }
  const { isMobile } = useIsMobile(1024)

  const tariffVpn = [
    {
      price: 99,
      name: '1 месяц',
    },
    {
      price: 267,
      name: '3 месяца',
      sale: 10,
    },
    {
      price: 475,
      name: '6 месяцев',
      sale: 20,
    },
    {
      price: 832,
      name: '12 месяцев',
      sale: 30,
    },
  ]

  return (
    <>
      <section className="landing-banner">
        <div className="container">
          <div className="landing-banner__block">
            <div className="landing-banner__info vpn__info ">
              <h1>
                <span className={'light'} style={{ color: '#fff' }}>
                  KИRA.<b>VPN</b>
                </span>
              </h1>
              <h2>
                Ваша цифровая крепость
                <br /> в мире онлайн!
              </h2>
              <p>
                Устали от ограничений в интернете? Хотите защитить свои данные и сохранить
                анонимность? KИRA.VPN - это ваш надежный щит в цифровом мире! С его помощью вы
                получите доступ к свободному Интернету, где бы вы ни находились.
              </p>
              <a href="https://t.me/kira_vpn_bot" target="_blank">
                <button type="button">Попробовать бесплатно</button>
              </a>
            </div>
            <div className="landing-banner__img">
              <img src={mainVpn} loading="lazy" alt="Поставщикам" />
            </div>
          </div>
        </div>
      </section>

      <section className="landing-section landing-section2">
        <div className="container">
          <div className="landing-title">
            <h2>Почему выбирают KИRA.VPN:</h2>
          </div>
          <div className="landing-section2__list landing-vpn-list">
            <div className="landing-section2-item">
              <div className="landing-section2-item__icon">
                <span>
                  <VpnFeature1JSX />
                </span>
              </div>
              <div className="landing-section2-item__title">Абсолютная конфиденциальность</div>
              <div className="landing-section2-item__text">
                Мы не храним логи ваших действий. Ваша онлайн-активность остается полностью
                приватной и защищенной.
              </div>
            </div>
            <div className="landing-section2-item">
              <div className="landing-section2-item__icon">
                <span>
                  <VpnFeature2JSX />
                </span>
              </div>
              <div className="landing-section2-item__title">Молниеносная скорость соединения</div>
              <div className="landing-section2-item__text">
                Зашифруйте свой трафик за считанные секунды. Наслаждайтесь быстрым интернетом без
                задержек.
              </div>
            </div>
            <div className="landing-section2-item">
              <div className="landing-section2-item__icon">
                <span>
                  <VpnFeature3JSX />
                </span>
              </div>
              <div className="landing-section2-item__title">Свободный доступ к контенту</div>
              <div className="landing-section2-item__text">
                Никаких ограничений на контент - наслаждайтесь свободным серфингом независимо от
                вашего местоположения.
              </div>
            </div>
            <div className="landing-section2-item">
              <div className="landing-section2-item__icon">
                <span>
                  <VpnFeature4JSX />
                </span>
              </div>
              <div className="landing-section2-item__title">Защита данных на всех устройствах</div>
              <div className="landing-section2-item__text">
                VPN обеспечивает надежную защиту на любых устройствах, с помощью которых вы выходите
                в интернет.
              </div>
            </div>
            <div className="landing-section2-item">
              <div className="landing-section2-item__icon">
                <span>
                  <VpnFeature5JSX />
                </span>
              </div>
              <div className="landing-section2-item__title">Простое подключение одним кликом</div>
              <div className="landing-section2-item__text">
                Нет необходимости в сложных настройках, подключение происходит автоматически к
                оптимальному серверу.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="landing-section landing-section2">
        <div className="container">
          <div className="landing-title">
            <h2>Тарифы</h2>
          </div>
          <div className="landing-section2__list tariff__list">
            {tariffVpn.map((item) => {
              const { price, sale, name } = item
              const priceActual = getCurrencyCounty(price, false, false, true)
              return (
                <div className="tariff" key={name}>
                  <div className="tariff__header">
                    {!!sale && <div className={'tariff-sale'}>Скидка {sale} %</div>}

                    <div className="tariff__name">{item.name}</div>
                    <div className="tariff__price">
                      <span className="price">
                        <span>
                          <strong>{priceActual}</strong> <>{currency}</>
                        </span>
                      </span>
                    </div>
                  </div>

                  <div className="tariff__footer">
                    <div className="tariff__btn">
                      <a href="https://t.me/kira_vpn_bot" target="_blank">
                        <button>Подключить</button>
                      </a>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
          <section className="banner-support banner-support--reverse landing-support">
            <div className="container">
              <div className="banner-support__block">
                <div className="blob blob1">
                  <img src={cloud1} loading="lazy" alt="image" />
                </div>
                <div className="blob blob2">
                  <img src={cloud2} loading="lazy" alt="image" />
                </div>
                <div className="blob blob3">
                  <img src={cloud3} loading="lazy" alt="image" />
                </div>
                <h2>Специальное предложение</h2>
                <p>Доступ для пользователей, оплативших подписку на портале KIRA - бесплатно!</p>
                <div className="banner-support__btn">
                  <a href={'https://t.me/kira_vpn_bot'} target="_blank">
                    Попробовать бесплатно
                  </a>
                </div>
                <div className="banner-support__free">
                  или <span> 3 дня </span> на пробный период
                </div>
              </div>
            </div>
          </section>
        </div>
      </section>

      <section className="landing-section landing-section-partner">
        <div className="container">
          <div className="landing-title">
            <h2>Для кого подойдет?</h2>
          </div>
          <div className="landing-section3__list landing-vpn-list">
            <div className="landing-section3-item">
              <div className="landing-section3-item__img">
                <img src={vpnUser1} loading="lazy" alt="Поиск новых поставщиков и агентов" />
              </div>
              <div className="landing-section3-item__text">Путешественникам</div>
            </div>
            <div className="landing-section3-item">
              <div className="landing-section3-item__img">
                <img src={vpnUser2} loading="lazy" alt="Актуальная информация" />
              </div>
              <div className="landing-section3-item__text">Геймерам</div>
            </div>
            <div className="landing-section3-item">
              <div className="landing-section3-item__img">
                <img src={vpnUser3} loading="lazy" alt="Возможность провести одноразовую сделку" />
              </div>
              <div className="landing-section3-item__text">Офисным работникам</div>
            </div>
            <div className="landing-section3-item">
              <div className="landing-section3-item__img">
                <img src={vpnUser4} loading="lazy" alt="Увеличивается скорость принятия решений" />
              </div>
              <div className="landing-section3-item__text">Стримерам</div>
            </div>

            <div className="landing-section3-item ">
              <div className="landing-section3-item__img">
                <img src={vpnUserGroup1} loading="lazy" alt="Поиск новых поставщиков и агентов" />
              </div>
              <div className="landing-section3-item__text">и Всем, кто ценит приватность</div>
              <div className="landing-section3-item__img">
                <img src={vpnUserGroup2} loading="lazy" alt="Поиск новых поставщиков и агентов" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="landing-section landing-section-partner">
        <div className="container">
          <div className="landing-title">
            <h2>Поддерживаемые платформы:</h2>
          </div>
          <div className="landing-section3__list platform__list">
            <div className="platform-item">
              <div className="platform-item--img">
                <WindowsJSX />
              </div>
              <div className={'platform-item--title'}>Windows</div>
            </div>
            <div className="platform-item">
              <div className="platform-item--img">
                <MacOsJSX />
              </div>
              <div className={'platform-item--title'}>macOS</div>
            </div>
            <div className="platform-item">
              <div className="platform-item--img">
                <LinuxJSX />
              </div>
              <div className={'platform-item--title'}>Linux</div>
            </div>
            <div className="platform-item">
              <div className="platform-item--img">
                <IosJSX />
              </div>
              <div className={'platform-item--title'}>iOS</div>
            </div>
            <div className="platform-item">
              <div className="platform-item--img">
                <AndroidJSX />
              </div>
              <div className={'platform-item--title'}>Android</div>
            </div>
          </div>
        </div>
      </section>

      <section className="banner-support  landing-support mobi-margin">
        <div className="container">
          <div className="banner-support__block">
            <div className="blob blob1">
              <img src={blob1} loading="lazy" alt="image" />
            </div>
            <div className="blob blob2">
              <img src={blob2} loading="lazy" alt="image" />
            </div>
            <div className="blob blob3">
              <img src={blob3} loading="lazy" alt="image" />
            </div>
            <h2>
              KИRA.VPN - ваш надежный проводник <br /> в мире свободного интернета!
            </h2>
            <p>
              Защитите себя прямо сейчас - попробуйте KИRA.VPN с
              <b> бесплатным демо-доступом на 3 дня</b>
            </p>
            <div className="banner-support__btn">
              <a href={'https://t.me/kira_vpn_bot'} target="_blank">
                Попробовать бесплатно
              </a>
            </div>
          </div>
        </div>
      </section>

      <LandingPrice isOpen={isModalVisible} onClose={closeModal} />
    </>
  )
}

export default VpnLanding
