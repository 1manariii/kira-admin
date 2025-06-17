import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from 'react-router'

import { AuthProvider } from './services/AuthContext'
import { DomainTransitionProvider } from './shared/ui/transition-loader'
import { MainProvider } from './app/providers'
import type { Route } from './+types/root'

import { SuspenseWrapper } from 'app/providers/suspense'
import { lazy } from 'react'

// Подключаем внешние шрифты и CSS
export const links: Route.LinksFunction = () => [
  { rel: 'preconnect', href: 'https://fonts.googleapis.com'  },
  {
    rel: 'preconnect',
    href: 'https://fonts.gstatic.com', 
    crossOrigin: 'anonymous',
  },
  {
    rel: 'stylesheet',
    href: 'https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap',
  },
  // Подключаем основные стили
  { rel: 'stylesheet', href: '/assets/main.css' },
]

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
        <meta name="theme-color" content="#000000" /> 

        {/* Favicon */}
        <link rel="icon" href="/kira-logo.ico" />
        <link rel="apple-touch-icon" href="/logo192.png" />
        <link rel="manifest" href="/manifest.json" />

        {/* Yandex Metrika */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
              m[i].l=1*new Date();for(var j=0;j<document.scripts.length;j++){if(document.scripts[j].src===r){return}}
              k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})
              (window, document, "script", "https://mc.yandex.ru/metrika/tag.js",  "ym");
              ym(98964058, "init", { clickmap:true, trackLinks:true, accurateTrackBounce:true, webvisor:true });
            `,
          }}
        />

        {/* Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start': new Date().getTime(), event:'gtm.js'});
              var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})
              (window, document, 'script', 'dataLayer', 'GTM-P7F5VQ57');
            `,
          }}
        />

        {/* Bitrix24 Widget */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,u){var s=d.createElement('script');s.async=true;s.src=u+'?'+(Date.now()/60000|0);
              var h=d.getElementsByTagName('script')[0];h.parentNode.insertBefore(s,h);})
              (window, document, 'https://cdn-ru.bitrix24.ru/b22973810/crm/site_button/loader_4_j0ygpi.js');
            `,
          }}
        />

        {/* SEO / Verification */}
        <meta name="verify-admitad" content="6b8462eb24" />
        <meta name="google-site-verification" content="gVr286gFoWiLCSisliix9BtEHQCGrD6xmih9hJjJXXRA" />

        {/* Title */}
        <title>KIRA | B2B маркетплейс для дистрибьюторов и производителей</title>

        {/* Meta + Links */}
        <Meta />
        <Links />
      </head>
      <body>
        <div id="root">{children}</div>

        {/* Scroll Restoration */}
        <ScrollRestoration />

        {/* Client-side scripts */}
        <Scripts />

        {/* Google Tag Manager noscript */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-P7F5VQ57"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          ></iframe>
        </noscript>

        {/* Yandex Metrika noscript */}
        <noscript>
          <div>
            <img
              src="https://mc.yandex.ru/watch/98964058"
              style={{ position: 'absolute', left: '-9999px' }}
              alt=""
              loading="lazy"
            />
          </div>
        </noscript>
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
      error.status === 404
        ? 'The requested page could not be found.'
        : error.statusText || details
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message
    stack = error.stack
  }

  return (
    <>
      <main className="pt-16 p-4 container mx-auto">
        <h1>{message}</h1>
        <p>{details}</p>
        {stack && (
          <pre className="w-full p-4 overflow-x-auto">
            <code>{stack}</code>
          </pre>
        )}
      </main>
    </>
  )
}