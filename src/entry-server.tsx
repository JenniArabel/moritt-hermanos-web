import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import { HelmetProvider } from 'react-helmet-async'
import App from './App'

export { staticRoutes } from './content/routes'
export { siteInfo } from './content/site'

export function render(url: string) {
  return renderToString(
    <html>
      <head />
      <body>
        <div id="root">
          <HelmetProvider>
            <StaticRouter location={url}>
              <App />
            </StaticRouter>
          </HelmetProvider>
        </div>
      </body>
    </html>,
  )
}
