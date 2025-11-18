import { FC, useEffect, useState } from 'react'
import { NavLink } from 'react-router'
import MainLogo from '../../assets/MainLogo'
import { CabLogo, ListLogo, SettingsLogo } from '../../entities/header/logos'
import Cookies from 'js-cookie'
import LanguagesFlags from 'features/header/ui/language-flags'
import { Slider } from '@mui/material'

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
          <div className="logos">
            <LanguagesFlags openSettings={onCloseSettings} isOtherDomain={isOtherDomain} />
            <SettingsLogo turnSettings={openSettings} />
          </div>

          <NavLink
            to={token && !isSubDomain ? '/search' : '/'}
            className="main-logo-link"
            onClick={onCloseSettings}
          >
            <div className={'main-logo'}>
              {logo || <MainLogo />}
            </div>
          </NavLink>

          <div className="logos">
            <ListLogo isOtherDomain={isOtherDomain} />
            <CabLogo turnProfile={openProfile} isOtherDomain={isOtherDomain} />
          </div>
        </nav>
      </div>
    </header>
  )
}