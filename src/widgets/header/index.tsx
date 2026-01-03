import { FC, useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router'
import MainLogo from '../../assets/MainLogo'
import { CabLogo, ListLogo, SettingsLogo } from '../../entities/header/logos'
import Cookies from 'js-cookie'
import LanguagesFlags from 'features/header/ui/language-flags'
import { Slider } from '@mui/material'
import { Link } from 'react-router'
import { useGetUser } from 'features/profile/api'

interface IProps {
  openMenu?: () => void
  openProfile: () => void
  openSettings?: (onClose?: boolean) => void
  onCloseSettings: () => void
  isOtherDomain?: boolean
  logo?: React.ReactNode
}

export const Header: FC<IProps> = ({
  openMenu,
  openProfile,
  openSettings,
  onCloseSettings,
  isOtherDomain,
  logo
}) => {
  const [isSubDomain, setIsSubDomain] = useState(false)
  const {userData} = useGetUser()
  // Получаем токен из куки
  const token = Cookies.get('kira_access_token')

  // Проверяем поддомен только на клиенте
  useEffect(() => {
    const hostname = window.location.hostname
    setIsSubDomain(hostname.includes('vpn.') || hostname.includes('dosie.') || hostname.includes('partner.'))
  }, [])

  return (
    <header className="header">
      <div className="container">
        <nav className="header__nav">
          <NavLink
            to={token && !isSubDomain ? '/' : '/'}
            className="main-logo-link"
            onClick={onCloseSettings}
          >
            <div className={'main-logo'}>
              {logo || <MainLogo />}
            </div>
          </NavLink>

          <div className="header__nav-list">
            <span className="header__nav-user">Добро пожаловать{ `, ${userData?.first_name}` || 'в админ-панель'}</span>
            <nav className="header__nav-links" aria-label="Дополнительные действия">
              <a href="https://kiratest.ru" target="_blank" rel="noopener noreferrer">
                Открыть сайт
              </a>
              <Link to="password_change">Изменить пароль</Link>
              <Link to="quit">Выйти</Link>
            </nav>
          </div>
        </nav>
      </div>
    </header>
  )
}