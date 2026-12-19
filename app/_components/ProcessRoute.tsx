type Stop = {
  title: string
  body: string
  focal?: boolean
}

const STOPS: Stop[] = [
  {
    title: 'We listen first',
    body: 'We map your workflows, pain points and customer journey before we write any strategy or code.',
  },
  {
    title: 'We build it fast',
    body: 'Custom solutions built for your business, never a template or a chatbot bolted onto your website.',
    focal: true,
  },
  {
    title: 'You ship. We stay.',
    body: 'We handle updates, monitoring and improvements, so your team can get on with its own work.',
  },
]

function Track({ open }: { open: boolean }) {
  return (
    <span className={open ? 'stop-track is-open' : 'stop-track'} aria-hidden="true">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" focusable="false">
        <line className="track-h" x1="0" y1="50" x2="100" y2="50" />
        <line className="track-v" x1="50" y1="0" x2="50" y2="100" />
      </svg>
    </span>
  )
}

function Station({ n, focal }: { n: number; focal: boolean }) {
  return (
    <svg className={focal ? 'stop-mark is-focal' : 'stop-mark'} viewBox="0 0 56 56" aria-hidden="true" focusable="false">
      <circle cx="28" cy="28" r="26" />
      <text x="28" y="28" textAnchor="middle" dominantBaseline="central">
        {n}
      </text>
    </svg>
  )
}

export default function ProcessRoute() {
  return (
    <ol className="route">
      {STOPS.map((stop, i) => (
        <li key={stop.title} className={stop.focal ? 'stop is-focal' : 'stop'}>
          <Track open={i === STOPS.length - 1} />
          <Station n={i + 1} focal={Boolean(stop.focal)} />
          <div className="stop-copy">
            <h3>{stop.title}</h3>
            <p>{stop.body}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}
