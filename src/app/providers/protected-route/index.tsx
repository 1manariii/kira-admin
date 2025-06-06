import Cookies from 'js-cookie'
import { useGetUser } from '../../../features/profile/api'
import React, { ReactNode, useEffect } from 'react'
import { Navigate, useNavigate, useLocation } from 'react-router'
import { Loader } from '../../../shared/ui/loader'

const ProtectedRoute = ({ children }: { children: ReactNode }) => {
  const { isSuccess, isPending, isError } = useGetUser()
  const location = useLocation()
  const navigate = useNavigate()

  // Для SSR: проверяем наличие токена через Cookie, а не через window
  const token = Cookies.get('kira_access_token')
  const isAuthApp = Cookies.get('kira_login')

  if (isPending) {
    return <Loader isFixed />
  }

  if (!token) {
    // Вместо window.location — используем react-router
    // Но если вы хотите перейти на внешний домен — тогда window.location безопасно использовать внутри useEffect
    const currentHost = typeof window !== 'undefined' ? window.location.hostname : 'localhost'
    const protocol = typeof window !== 'undefined' ? window.location.protocol : 'https:'
    const port = typeof window !== 'undefined' ? window.location.port : ''
    
    const isLocalhost =
      currentHost === 'localhost' || currentHost.endsWith('.localhost')

    let baseDomain
    if (isLocalhost) {
      baseDomain = 'localhost'
    } else {
      const parts = currentHost.split('.')
      baseDomain = parts.slice(-2).join('.')
    }

    const targetHost = `id.${baseDomain}`
    const targetPath = isAuthApp ? '/login' : '/register'
    const targetUrl = `${protocol}//${targetHost}${port ? `:${port}` : ''}${targetPath}`

    // Только на клиенте можно использовать window.location.href
    useEffect(() => {
      if (typeof window !== 'undefined') {
        window.location.href = targetUrl
      }
    }, [])

    // Пока выполняется переход – показываем лоадер
    return <Loader isFixed />
  }

  return <>{children}</>
}

export default ProtectedRoute