import { Intro, Callout } from '@/components/Frame'
import { Venture } from '@/components/Sections'
import { meta } from '@/lib/site'
const standards = [
  [
    'Engineering ownership',
    'Your architect documents key decisions and alternatives. A second engineer reviews changes. We agree on acceptance tests and hand over code, operating guides and a release checklist.',
  ],
  [
    'Security & compliance',
    'Before access begins, we agree on data handling, least-privilege permissions, environment boundaries and escalation contacts. We map the evidence your review team needs to each release.',
  ],
  [
    'Distributed delivery',
    'We document working-hour overlap, who takes over at the end of each shift and which decisions need a live discussion. Shared decision records keep teams in different time zones aligned.',
  ],
]
export const metadata = meta(
  '/about',
  'About & Delivery Standards',
  'Meet Qonic Systems, the company behind our enterprise consulting practice and ShutterPact. Review engineering, access and global delivery standards.',
)
export default function Page() {
  return (
    <>
      <Intro
        title="One company, two ways to build."
        page="About Qonic Systems"
        path="/about"
        art="edge"
        blurb="Qonic Systems is a technology company. We design and deliver enterprise platforms for clients and build our own products through an independent studio."
        href="#standards"
        action="Our delivery standards"
      />
      <section id="standards" className="wrap block-space">
        <div className="kicker">How we operate</div>
        <h2>Delivery standards</h2>
        <div className="services">
          {standards.map(([name, desc], i) => (
            <article key={name}>
              <span className="mono">0{i + 1}</span>
              <h3>{name}</h3>
              <div>
                <p>{desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <Venture />
      <Callout title="Discuss your delivery requirements." />
    </>
  )
}
