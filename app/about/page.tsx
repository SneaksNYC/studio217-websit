import type { Metadata } from 'next'
import './about.css'
import { CONTACT_EMAIL, SiteFooter, SiteHeader } from '../_components/SiteChrome'

export const metadata: Metadata = {
  title: 'About Studio217 — AI Automation Agency for Travel',
  description:
    'Learn about Studio217, an NYC-based AI automation agency that builds AI customer service and workflow tools for travel agencies and tour operators. We build what we use ourselves.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About Studio217 — AI Automation Agency for Travel',
    description:
      'Studio217 is a New York-based AI agency specializing in automation and customer service tools for the travel industry.',
    url: 'https://studio217.ai/about',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'STUDIO217' }],
  },
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What does Studio217 do?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Studio217 is an AI automation agency that designs and deploys AI-powered customer service and workflow automation tools for travel agencies and tour operators. We handle everything from AI chatbot integration to full back-office automation.',
      },
    },
    {
      '@type': 'Question',
      name: 'Who does Studio217 work with?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Studio217 primarily serves travel agencies, tour operators, and travel tech companies. Our tools are built for teams that handle high volumes of customer inquiries, bookings, and itinerary management.',
      },
    },
    {
      '@type': 'Question',
      name: 'What AI tools does Studio217 build?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We build AI customer service agents, automated booking assistants, itinerary generators, FAQ bots, and back-office workflow automation. All tools are customized for the travel industry.',
      },
    },
    {
      '@type': 'Question',
      name: 'Where is Studio217 located?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Studio217 is based in New York City, NY.',
      },
    },
    {
      '@type': 'Question',
      name: 'How is Studio217 different from other AI agencies?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Studio217 operates by a simple principle: we build what we use ourselves. Every tool we deploy for clients has been tested and refined in our own operations first. This means our solutions are practical, battle-tested, and built for real-world travel workflows.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can Studio217 automate customer service for a travel agency?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Studio217 specializes in AI customer service automation for travel agencies. We can deploy AI agents that handle common inquiries, follow up on bookings, answer destination questions, and escalate complex cases to human agents — all without disrupting existing workflows.',
      },
    },
    {
      '@type': 'Question',
      name: 'Does Studio217 offer AI tools for tour operators?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Tour operators are a core segment we serve. We build AI tools that help operators manage guest communications, automate pre-trip and post-trip messaging, and streamline operations across multiple tours or destinations.',
      },
    },
  ],
}

const WHAT_WE_DO = [
  {
    title: 'AI Customer Service',
    desc: 'Deploy AI agents that handle customer inquiries, booking questions, and support requests 24/7 — without losing the human touch.',
  },
  {
    title: 'Travel Agency Automation',
    desc: 'Automate repetitive back-office tasks: itinerary generation, follow-up emails, booking confirmations, and more.',
  },
  {
    title: 'AI Tools for Tour Operators',
    desc: 'Custom AI tools that help tour operators manage guest communications, pre-trip messaging, and operational workflows at scale.',
  },
  {
    title: 'Workflow Integration',
    desc: 'Connect your existing tools — CRMs, booking platforms, email — with AI layers that make everything faster and smarter.',
  },
]

const FAQ = [
  {
    q: 'What does Studio217 do?',
    a: 'Studio217 is an AI automation agency that designs and deploys AI-powered customer service and workflow automation tools for travel agencies and tour operators. We handle everything from AI chatbot integration to full back-office automation.',
  },
  {
    q: 'How is Studio217 different from other AI agencies?',
    a: 'We operate by a simple principle: we build what we use ourselves. Every tool we deploy for clients has been tested and refined in our own operations first. This means our solutions are practical, battle-tested, and built for real-world travel workflows — not just demos.',
  },
  {
    q: 'Can you automate customer service for a travel agency?',
    a: 'Yes. We specialize in AI customer service automation for travel agencies. We can deploy AI agents that handle common inquiries, follow up on bookings, answer destination questions, and escalate complex cases to human agents — seamlessly.',
  },
  {
    q: 'Do you build AI tools for tour operators?',
    a: 'Yes. Tour operators are a core segment we serve. We build tools that help operators manage guest communications, automate pre-trip and post-trip messaging, and streamline operations across multiple tours or destinations.',
  },
  {
    q: 'Where is Studio217 based?',
    a: 'We are based in New York City, NY.',
  },
  {
    q: 'How do I get started with Studio217?',
    a: `Reach out at ${CONTACT_EMAIL}. We will schedule a discovery call to understand your workflows and identify where AI can make the biggest impact.`,
  },
]

export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, '\\u003c') }} />

      <div className="surface-blue">
        <SiteHeader page="about" />
        <section className="about-intro" aria-labelledby="about-title">
          <div className="container about-intro-grid">
            <h1 id="about-title">About Studio217</h1>
            <div className="about-intro-copy slab slab-end">
              <p className="about-lead">
                Studio217 is an AI automation agency based in New York City. We build AI-powered customer service and
                workflow automation tools for travel agencies and tour operators.
              </p>
              <p>
                Our founding principle is simple: <strong>we build what we use ourselves.</strong> Every tool we ship
                has been tested, refined, and proven in real operations before it reaches a client.
              </p>
            </div>
          </div>
        </section>
      </div>

      <main id="main">
        <section className="about-section" aria-labelledby="what-title">
          <div className="container">
            <h2 id="what-title" className="about-title">
              What We Build for Travel Teams
            </h2>
            <ul className="about-grid">
              {WHAT_WE_DO.map((item) => (
                <li key={item.title} className="about-cell">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="about-section about-serve" aria-labelledby="serve-title">
          <div className="container about-split">
            <div>
              <h2 id="serve-title" className="about-title">
                Who We Serve
              </h2>
              <p className="about-note">Studio217 primarily works with:</p>
            </div>
            <ul className="serve-list">
              <li>
                <strong>Travel agencies</strong> looking to automate customer service and reduce response times with AI
              </li>
              <li>
                <strong>Tour operators</strong> who need to manage high volumes of guest communications efficiently
              </li>
              <li>
                <strong>Travel tech companies</strong> that want to embed AI capabilities into their existing products
              </li>
            </ul>
          </div>
        </section>

        <section className="about-section" aria-labelledby="faq-title">
          <div className="container">
            <h2 id="faq-title" className="about-title">
              Frequently Asked Questions
            </h2>
            <div className="faq">
              {FAQ.map((item) => (
                <div key={item.q} className="faq-row">
                  <h3>{item.q}</h3>
                  <p>{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="about-cta surface-blue" aria-labelledby="cta-title">
          <div className="container about-cta-grid">
            <h2 id="cta-title" className="about-title">
              Ready to automate your travel business with AI?
            </h2>
            <p className="slab">Let&apos;s talk about your workflows and where AI can help.</p>
            <a className="button" href={`mailto:${CONTACT_EMAIL}`}>
              Contact Studio217
            </a>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  )
}
