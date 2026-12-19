import type { Metadata } from 'next'
import './home.css'
import ProcessRoute from './_components/ProcessRoute'
import { CONTACT_EMAIL, SiteFooter, SiteHeader } from './_components/SiteChrome'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
}

const SERVICES = [
  {
    name: 'CX Consulting',
    body: 'We audit and redesign your customer experience end to end: service quality, loyalty programs, satisfaction tracking and every touchpoint in between.',
    link: 'Talk to us about CX consulting',
  },
  {
    name: 'AI Innovation',
    body: 'AI tools built around your workflows. They automate the repetitive work, surface what matters and make each person on your team more effective.',
    link: 'Talk to us about AI tools',
  },
  {
    name: 'Growth',
    body: 'Ideas that solve real business problems and grow your customer base, from brand positioning to growth strategy.',
    link: 'Talk to us about growth',
  },
]

const INDUSTRIES = [
  {
    name: 'Retail & E-commerce',
    body: 'Turn one-time shoppers into regulars. We build retention programs and service experiences that keep customers coming back.',
  },
  {
    name: 'Travel & Hospitality',
    body: 'Guest satisfaction is everything here. We help hotels, agencies and airlines deliver experiences worth talking about.',
  },
  {
    name: 'Financial & Professional Services',
    body: 'Client trust is your product. We help firms build the service standards and loyalty systems that justify premium pricing.',
  },
  {
    name: 'Tech & SaaS',
    body: 'Churn is a customer experience problem. We diagnose it, fix onboarding and design touchpoints that turn users into advocates.',
  },
]

export default function Home() {
  return (
    <>
      <div className="surface-blue">
        <SiteHeader page="home" />
        <section className="hero" aria-labelledby="hero-title">
          <div className="container hero-grid">
            <div className="hero-copy">
              <h1 id="hero-title">We build what we use ourselves.</h1>
              <p className="hero-lead">STUDIO217 is a New York agency for customer experience, AI tools and growth.</p>
              <div className="hero-actions">
                <a className="button" href="#contact">
                  Start a project
                </a>
                <a className="text-link" href="#services">
                  Explore services
                </a>
              </div>
            </div>
            <div className="hero-figure">
              <img
                src="/brand/hero-sorter.svg"
                width={532}
                height={392}
                alt="Line drawing of a desk letter rack holding twelve envelopes, with one envelope lifted out of its slot and highlighted."
              />
            </div>
          </div>
        </section>
      </div>

      <main id="main">
        <section id="services" className="services" aria-labelledby="services-title">
          <div className="container">
            <h2 id="services-title" className="section-title">
              Three disciplines, one approach
            </h2>
            <ul className="service-list">
              {SERVICES.map((service) => (
                <li key={service.name} className="service">
                  <h3>{service.name}</h3>
                  <p>{service.body}</p>
                  <a className="text-link" href="#contact">
                    {service.link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="process" className="process" aria-labelledby="process-title">
          <div className="container">
            <div className="process-head">
              <h2 id="process-title" className="section-title">
                From kickoff to live in weeks, not months
              </h2>
              <p>
                We move fast without cutting corners. Every engagement starts with listening and ends with something
                that works.
              </p>
            </div>
            <ProcessRoute />
          </div>
        </section>

        <section className="quote" aria-labelledby="quote-title">
          <div className="container">
            <h2 id="quote-title" className="visually-hidden">
              In a client&apos;s words
            </h2>
            <figure className="quote-figure">
              <span className="quote-mark" aria-hidden="true">
                &ldquo;
              </span>
              <blockquote>
                <p>
                  They came in as consultants and left having built us an AI tool we use every single day. That&apos;s
                  the difference.
                </p>
              </blockquote>
              <figcaption>
                <cite>— STUDIO217 Client</cite>
              </figcaption>
            </figure>
          </div>
        </section>

        <section id="industries" className="industries" aria-labelledby="industries-title">
          <div className="container industries-grid">
            <h2 id="industries-title" className="section-title">
              Built for businesses that run on customer relationships
            </h2>
            <ul className="industry-grid">
              {INDUSTRIES.map((industry) => (
                <li key={industry.name} className="industry">
                  <h3>{industry.name}</h3>
                  <p>{industry.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="contact" className="contact surface-blue" aria-labelledby="contact-title">
          <div className="container contact-grid">
            <h2 id="contact-title" className="section-title">
              Tell us what you want to build
            </h2>
            <p className="contact-lead">Strategy, technology or growth: write to us and we&apos;ll work it out together.</p>
            <a className="contact-email" href={`mailto:${CONTACT_EMAIL}`}>
              {CONTACT_EMAIL}
            </a>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  )
}
