import Logo from './Logo'

type Page = 'home' | 'about' | 'other'

const CONTACT_EMAIL = 'hello@studio217.ai'

export function SiteHeader({ page }: { page: Page }) {
  const base = page === 'home' ? '' : '/'
  return (
    <header className="site-header">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="container">
        <a className="wordmark" href="/" aria-label="studio217 home">
          <Logo />
        </a>
        <nav className="site-nav" aria-label="Main">
          <ul>
            <li>
              <a href={`${base}#services`}>Services</a>
            </li>
            <li>
              <a href={`${base}#process`}>Process</a>
            </li>
            <li>
              <a href={`${base}#industries`}>Industries</a>
            </li>
            <li>
              <a href="/about" aria-current={page === 'about' ? 'page' : undefined}>
                About
              </a>
            </li>
          </ul>
        </nav>
        <a className="button" href={`${base}#contact`}>
          Start a project
        </a>
      </div>
    </header>
  )
}

export function SiteFooter() {
  return (
    <footer className="site-footer surface-deep">
      <div className="container">
        <div className="footer-brand">
          <a className="wordmark" href="/" aria-label="studio217 home">
            <Logo />
          </a>
          <p className="footer-slogan">We build what we use ourselves</p>
        </div>
        <ul className="footer-links" aria-label="Footer">
          <li>
            <a className="text-link" href="/about">
              About Studio217
            </a>
          </li>
          <li>
            <a className="text-link" href="/hotels">
              Hotel reservations
            </a>
          </li>
          <li>
            <a className="text-link" href={`mailto:${CONTACT_EMAIL}`}>
              {CONTACT_EMAIL}
            </a>
          </li>
        </ul>
        <div className="footer-meta">
          <span>© 2026 Studio217</span>
          <span>New York</span>
        </div>
      </div>
    </footer>
  )
}

export { CONTACT_EMAIL }
