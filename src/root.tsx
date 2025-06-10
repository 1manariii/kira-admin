import { isRouteErrorResponse, Links, Meta, Outlet, Scripts, ScrollRestoration } from 'react-router'

import { AuthProvider } from './services/AuthContext'
import { DomainTransitionProvider } from './shared/ui/transition-loader'
import { MainProvider } from './app/providers'
import type { Route } from './+types/root'
import './app.css'
import './app/styles/App.scss'
import './app/styles/index.scss'
import './app/styles/variables.css'
import 'widgets/header/Header.scss'
import 'assets/input.scss'
import 'shared/ui/form/custom-select/CustomSelect.scss'
import 'features/header/ui/language-flags/LanguagesFlags.scss';

import { SuspenseWrapper } from 'app/providers/suspense'
import { lazy } from 'react'

export const links: Route.LinksFunction = () => [
  { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
  {
    rel: 'preconnect',
    href: 'https://fonts.gstatic.com',
    crossOrigin: 'anonymous',
  },
  {
    rel: 'stylesheet',
    href: 'https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap',
  },
]

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  )
}

export default function App() {
  return (
    <DomainTransitionProvider>
      <MainProvider>
        <AuthProvider>
          <Outlet />
        </AuthProvider>
      </MainProvider>
    </DomainTransitionProvider>
  )
}
const LazyNotFound = lazy(() => import('./pages/not-found/index'))

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = 'Oops!'
  let details = 'An unexpected error occurred.'
  let stack: string | undefined

  if (isRouteErrorResponse(error)) {
    if (error.status === 404) {
      return (
        <DomainTransitionProvider>
          <MainProvider>
            <AuthProvider>
              <SuspenseWrapper>
                <LazyNotFound />
              </SuspenseWrapper>
            </AuthProvider>
          </MainProvider>
        </DomainTransitionProvider>
      )
    }
    message = error.status === 404 ? '404' : 'Error'
    details =
      error.status === 404 ? 'The requested page could not be found.' : error.statusText || details

  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message
    stack = error.stack
  }

  return (
    <>
      <main className="pt-16 p-4 container mx-auto">
        <h1>{message}</h1 >
        <p>{details}</p>
        {
          stack && (
            <pre className="w-full p-4 overflow-x-auto">
              <code>{stack}</code>
            </pre>
          )
        }
      </main >
    </>

  )
}
