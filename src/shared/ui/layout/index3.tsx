import clsx from 'clsx'
import { DemoBanner } from 'entities/demo-banner'
import { LanguageSelect } from 'features/header/ui/language-select'
import { useGetUser } from 'features/profile/api'
import { useGetCountries, useGetCurrencies } from '../../../features/utils/api'
import React, { FC, PropsWithChildren, useContext, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import CommonContext from 'services/AuthContext'
import AuthService from '../../services/auth/auth.service'
import Footer from 'widgets/footer'
import { Header } from 'widgets/header'

interface IProps extends PropsWithChildren {
  isOtherDomain?: boolean
  isBanner?: boolean
  noScrollUp?: boolean
  logo?: React.ReactNode
}

const Layout: FC<IProps> = ({ children, isOtherDomain, isBanner, logo, noScrollUp }) => {
  const [isOpenMenu, setIsOpenMenu] = useState(false)
  const [isOpenProfile, setIsOpenProfile] = useState(false)
  const [isOpenSettings, setIsOpenSettings] = useState(false)
  const [countryList, setCountryList] = useState<any>(false)
  const { authState } = useContext(CommonContext)
  const { userData } = useGetUser()

  const { data: countries } = useGetCountries()
  const { data: currencies } = useGetCurrencies()

  // --- Подготовка данных ---
  useEffect(() => {
    if (countries && currencies) {
      const selectOptions = countries.map((country) => {
        const currency = currencies.find((currency) => currency.country_id === country.id)
        return {
          value: country.id,
          flag: country.flag,
          label: `${currency?.id || ''} - ${country.name}`,
        }
      })
      setCountryList(selectOptions)
    }
  }, [currencies, countries])

  // --- Навигация ---
  const navigate = useNavigate()

  const navigateToMain = () => {
    if (window.location.hostname.includes('test')) {
      window.location.href = 'https://kiratest.ru'
    } else {
      window.location.href = 'https://kira.pw'
    }
    toggleMenu()
  }

  const navigateToProfile = () => {
    if (window.location.hostname.includes('test')) {
      window.location.href = 'https://kiratest.ru/account/profile';
    } else {
      window.location.href = 'https://kira.pw/account/profile';
    }
    toggleProfile()
  }

  const navigateLogout = async () => {
    await AuthService.logout()
    toggleProfile()
    if (window.location.hostname.includes('test')) {
      window.location.href = 'https://kiratest.ru'
    } else {
      window.location.href = 'https://kira.pw'
    }
  }

  // --- Прокрутка страницы ---
  useEffect(() => {
    if (!noScrollUp) {
      window.scrollTo(0, 0)
    }
  }, [noScrollUp])

  const toggleMenu = () => {
    if (isOpenMenu) {
      setIsOpenMenu(false)
      document.body.classList.remove('hidden')
    } else {
      setIsOpenMenu(true)
      if (isOpenSettings) setIsOpenSettings(false)
      if (isOpenProfile) setIsOpenProfile(false)
      document.body.classList.add('hidden')
    }
  }

  const toggleSettings = (onClose?: boolean) => {
    if (isOtherDomain) {
      if (window.location.hostname.includes('test')) {
        return (window.location.href = 'https://kiratest.ru/')
      } else {
        return (window.location.href = 'https://kira.pw/')
      }
    }

    if (isOpenSettings) {
      setIsOpenSettings(false)
      document.body.classList.remove('hidden')
    } else {
      setIsOpenSettings(true)
      if (isOpenMenu) setIsOpenMenu(false)
      if (isOpenProfile) setIsOpenProfile(false)
      document.body.classList.add('hidden')
    }
  }

  const clickOnOverlay = () => {
    setIsOpenMenu(false)
    setIsOpenProfile(false)
    setIsOpenSettings(false)
    document.body.classList.remove('hidden')
  }

  const toggleProfile = () => {
    console.log('test')
    if (isOpenProfile) {
      setIsOpenProfile(false)
      document.body.classList.remove('hidden')
    } else {
      setIsOpenProfile(true)
      if (isOpenMenu) setIsOpenMenu(false)
      if (isOpenSettings) setIsOpenSettings(false)
      document.body.classList.add('hidden')
    }
  }

  const onCloseSettings = () => {

    if (isOpenSettings) {
      setIsOpenSettings(false)
      document.body.classList.remove('hidden')
    }
  }

  return (
    <>
      {isBanner && <DemoBanner />}

      <Header
        logo={logo}
        openMenu={toggleMenu}
        openProfile={toggleProfile}
        onCloseSettings={onCloseSettings}
        openSettings={toggleSettings}
        isOtherDomain={isOtherDomain}
      />

      <div
        onClick={clickOnOverlay}
        className={clsx((isOpenProfile || isOpenSettings) && `header-overlay`)}></div>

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
    </>
  )
}

export default Layout;