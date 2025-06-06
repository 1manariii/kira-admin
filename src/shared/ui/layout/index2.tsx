import clsx from 'clsx'
import { DemoBanner } from '../../../entities/demo-banner'
import { LanguageSelect } from '../../../features/header/ui/language-select'
import { useGetUser } from '../../../features/profile/api'
import { useGetCountries, useGetCurrencies } from '../../../features/utils/api'
import React, { FC, PropsWithChildren, useContext, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import CommonContext from '../../../services/AuthContext'
import AuthService from '../../services/auth/auth.service'
import { Footer } from '../../../widgets/footer'
interface IProps extends PropsWithChildren {
  isOtherDomain?: boolean
  isBanner?: boolean
  noScrollUp?: boolean
  logo?: React.ReactNode
}

export const Layout2: FC<IProps> = ({ children, isOtherDomain, isBanner, logo, noScrollUp }) => {
  const [isOpenMenu, setIsOpenMenu] = useState(false)
  const [isOpenProfile, setIsOpenProfile] = useState(false)
  const [isOpenSettings, setIsOpenSettings] = useState(false)
  const [countryList, setCountryList] = useState<any>(false)
  const { authState } = useContext(CommonContext)
  const { userData } = useGetUser()

  const { data: countries } = useGetCountries()
  const { data: currencies } = useGetCurrencies()

  useEffect(() => {
    const selectOptions =
      countries && currencies
        ? countries.map((country) => {
            const currency = currencies.find((currency) => currency.country_id === country.id)
            return {
              value: country.id,
              flag: country.flag,
              label: `${currency?.id || ''} - ${country.name}`,
            }
          })
        : []
    setCountryList(selectOptions)
  }, [currencies, countries])

  const navigate = useNavigate()
  const navigateToMain = () => {
    navigate('/')
    toggleMenu()
  }
  const navigateToProfile = () => {
    navigate('/account/profile')
    toggleProfile()
  }

  const navigateLogout = async () => {
    await AuthService.logout()
    toggleProfile()
    navigate('/')
    window.location.reload()
  }

  useEffect(() => {
    if (!noScrollUp) {
      window.scrollTo(0, 0)
    }
  }, [noScrollUp])

  const toggleMenu = () => {
    if (isOpenMenu) {
      setIsOpenMenu(false)
      document.getElementsByTagName('html')[0].classList.remove('hidden')
      document.body.classList.remove('hidden')
    } else {
      setIsOpenMenu(true)
      if (isOpenSettings) {
        setIsOpenSettings(false)
      }
      if (isOpenProfile) {
        setIsOpenProfile(false)
      }
      document.getElementsByTagName('html')[0].classList.add('hidden')
      document.body.classList.add('hidden')
    }
    setIsOpenMenu(!isOpenMenu)
  }
  const toggleSettings = (onClose?: boolean) => {
    if (isOtherDomain) {
      return (window.location.href = 'https://kira.pw/')
    }
    if (isOpenSettings) {
      setIsOpenSettings(false)
      document.getElementsByTagName('html')[0].classList.remove('hidden')
      document.body.classList.remove('hidden')
    } else {
      setIsOpenSettings(true)
      if (isOpenMenu) {
        setIsOpenMenu(false)
      }
      if (isOpenProfile) {
        setIsOpenProfile(false)
      }
      document.getElementsByTagName('html')[0].classList.add('hidden')
      document.body.classList.add('hidden')
    }
  }

  const clickOnOverlay = () => {
    setIsOpenMenu(false)
    setIsOpenProfile(false)
    setIsOpenSettings(false)
    document.getElementsByTagName('html')[0].classList.remove('hidden')
    document.body.classList.remove('hidden')
  }

  const toggleProfile = () => {
    if (isOpenProfile) {
      setIsOpenProfile(false)
      document.getElementsByTagName('html')[0].classList.remove('hidden')
      document.body.classList.remove('hidden')
    } else {
      setIsOpenProfile(true)
      if (isOpenMenu) {
        setIsOpenMenu(false)
      }
      if (isOpenSettings) {
        setIsOpenSettings(false)
      }
      document.getElementsByTagName('html')[0].classList.add('hidden')
      document.body.classList.add('hidden')
    }
  }

  const onCloseSettings = () => {
    if (isOpenSettings) {
      setIsOpenSettings(false)
      document.getElementsByTagName('html')[0].classList.remove('hidden')
      document.body.classList.remove('hidden')
    }
  }


  return (
      // <main>{children}</main>

    <div className="App">
      {isBanner && <DemoBanner />}

      {/* <Header
        logo={logo}
        openMenu={toggleMenu}
        openProfile={toggleProfile}
        onCloseSettings={onCloseSettings}
        openSettings={toggleSettings}
        isOtherDomain={isOtherDomain}
      /> */}
      <div
        onClick={clickOnOverlay}
        className={clsx((isOpenMenu || isOpenProfile || isOpenSettings) && `header-overlay`)}></div>
      <div className={clsx('menu-list', isOpenMenu && `active`)}>
        <ul>
          <li>
            <p onClick={authState ? navigateToMain : () => window.location.reload()}>
              К поиску товаров
            </p>
          </li>
          <li>
            <Link to={''} onClick={() => window.location.reload()}>
              Дистрибьюторы
            </Link>
          </li>
          <li>
            <Link to={''} onClick={() => window.location.reload()}>
              Вендоры
            </Link>
          </li>
          <li>
            <Link to={''} onClick={() => window.location.reload()}>
              Сетевые магазины
            </Link>
          </li>
        </ul>
      </div>
      <div className={clsx('profile-list', isOpenProfile && 'active')}>
        <ul>
          <li>
            <p onClick={navigateToProfile}>Личный кабинет</p>
          </li>
          <li>
            <p onClick={navigateLogout}>Выйти из профиля</p>
          </li>
        </ul>
      </div>
      <LanguageSelect isOpen={isOpenSettings} onClose={onCloseSettings} userData={userData} />

      <main>{children}</main>
      <Footer isOtherDomain={isOtherDomain} />
    </div>
  )
}
