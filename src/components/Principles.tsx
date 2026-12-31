const promises = [
  ['Senior-only delivery', 'Meet the people responsible for design and implementation.'],
  ['Transparent rates', 'See the roles, effort and costs behind your proposal.'],
  ['Multi-cloud expertise', 'One technical lead across platforms and integrations.'],
]
const paths = [
  <g key="people">
    <circle cx="19" cy="15" r="8" />
    <path d="M4 43v-3c0-8 6-12 15-12 3 0 5 .4 7 1M32 9a8 8 0 0 1 0 14" />
    <path d="m27 37 5 5 11-13" strokeWidth="4" stroke="var(--gold)" />
  </g>,
  <g key="bill">
    <path d="M10 4h27v40l-7-4-6 4-7-4-7 4zM16 13h14M16 20h9" />
    <path d="m24 30 5 4 12-13" strokeWidth="4" stroke="var(--gold)" />
  </g>,
  <g key="layers">
    <path d="m3 14 21-10 21 10-21 10z" fill="var(--gold)" stroke="var(--gold)" />
    <path d="m3 23 21 10 21-10M3 33l21 10 21-10M3 14l21 10 21-10" />
  </g>,
]
export function Principles() {
  return (
    <section className="principles" aria-label="Delivery commitments">
      <div className="wrap">
        {promises.map(([title, body], i) => (
          <div key={title}>
            <svg
              viewBox="0 0 48 48"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
              strokeLinecap="round"
              fill="none"
              aria-hidden
            >
              {paths[i]}
            </svg>
            <div>
              <h2>{title}</h2>
              <p>{body}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
