import type { Metadata } from 'next'
import './about/about.css'
import { SiteFooter, SiteHeader } from './_components/SiteChrome'

export const metadata: Metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <>
      <div className="surface-sand">
        <SiteHeader page="other" />
        <main id="main" className="about-cta" aria-labelledby="missing-title">
          <div className="container about-cta-grid">
            <h1 id="missing-title" className="about-title">
              This page does not exist
            </h1>
            <p className="slab">The link may be old, or the address may have a typing mistake.</p>
            <a className="button" href="/">
              Go to the home page
            </a>
          </div>
        </main>
      </div>
      <SiteFooter />
    </>
  )
}
