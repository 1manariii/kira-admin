import Cookies from 'js-cookie'
import {
  FC,
  PropsWithChildren,
  createContext,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react'

interface ContextProps {
  authState: boolean
  tokenKira: string | null | undefined
  currentCurrency: any
  onChangeCurrencyApp: React.Dispatch<any>
  setCurrentCurrency: React.Dispatch<any>
}

const defaultValue = {
  authState: false,
  tokenKira: null,
  currentCurrency: 'en',
  passwordRecovery: () => {},
  passwordChange: () => {},
  onChangeCurrencyApp: () => {},
  setCurrentCurrency: () => {},
} as ContextProps

const CommonContext = createContext<ContextProps>(defaultValue)

export const AuthProvider: FC<PropsWithChildren> = ({ children }) => {
  const initialAccessToken = Cookies.get('kira_access_token')

  const [accessToken, setAccessToken] = useState<null | string | undefined>(initialAccessToken)
  const [authState, setAuthState] = useState(!!initialAccessToken)

  const KIRA_CURRENCY_DEFAULT = (Cookies.get('kira_currency') || '{}') as string

  const KIRA_CURRENCY = JSON.parse(KIRA_CURRENCY_DEFAULT)

  const [currentCurrency, setCurrentCurrency] = useState(KIRA_CURRENCY)

  useEffect(() => {
    setCurrentCurrency(KIRA_CURRENCY)
  }, [KIRA_CURRENCY_DEFAULT])

  const initRef = useRef(false)

  const handleAuthChange = useCallback(() => {
    const currentAccessToken = Cookies.get('kira_access_token')
    const tokenExists = !!currentAccessToken
    setAccessToken(currentAccessToken)
    setAuthState(tokenExists)
  }, [])

  useEffect(() => {
    if (initRef.current) return
    initRef.current = true

    window.addEventListener('storage', handleAuthChange)
    window.addEventListener('cookiechange', handleAuthChange)
    window.addEventListener('focus', handleAuthChange)
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) {
        handleAuthChange()
      }
    })

    return () => {
      console.log('[AuthContext] Removing event listeners for auth changes')
      window.removeEventListener('storage', handleAuthChange)
      window.removeEventListener('cookiechange', handleAuthChange)
      window.removeEventListener('focus', handleAuthChange)
    }
  }, [handleAuthChange])

  const onChangeCurrencyApp = (data: string) => {
    setCurrentCurrency(data)
  }

  return (
    <CommonContext.Provider
      value={{
        authState,
        tokenKira: accessToken,
        currentCurrency,
        onChangeCurrencyApp,
        setCurrentCurrency,
      }}>
      {children}
    </CommonContext.Provider>
  )
}

export default CommonContext
