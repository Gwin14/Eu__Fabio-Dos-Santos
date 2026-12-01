import { StrictMode } from 'react'
import { createRoot, hydrateRoot, type Root } from 'react-dom/client'
import { flushSync } from 'react-dom'
import { Nav, Main, Footer } from './Page'
import './page.css'

// Three roots so the body keeps the kit's shell: header.nav, main, footer.closing.
const parts: [string, React.ReactNode][] = [
  ['nav-root', <Nav />],
  ['top', <Main />],
  ['contact', <Footer />],
]

for (const [id, node] of parts) {
  const el = document.getElementById(id)!
  const tree = <StrictMode>{node}</StrictMode>
  if (el.firstElementChild) hydrateRoot(el, tree)
  else flushSync(() => { (createRoot(el) as Root).render(tree) })
}

// The design kit's behaviour (nav sheet, tabs, hovers, fragments, moments, diagrams) runs on the
// finished DOM, so it loads after React has put the markup in place.
const kit = ['system.js', 'motion/motion.js', 'layout/layout.js', 'diagrams/mount.js']
requestAnimationFrame(() => {
  for (const src of kit) {
    const s = document.createElement('script')
    s.type = 'module'
    s.src = new URL(`assets/${src}`, document.baseURI).href
    document.body.appendChild(s)
  }
})
