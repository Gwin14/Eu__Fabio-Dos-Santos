import { renderToString } from 'react-dom/server'
import { Nav, Main, Footer } from './Page'

export function render() {
  return {
    nav: renderToString(<Nav />),
    main: renderToString(<Main />),
    footer: renderToString(<Footer />),
  }
}
