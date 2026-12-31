import { Intro, Callout } from '@/components/Frame'
import { Practices, Flow } from '@/components/Sections'
import { meta } from '@/lib/site'
export const metadata = meta(
  '/services',
  'Technology Practices',
  'Explore Adobe Experience Cloud, Salesforce, ServiceNow and cloud integration services from Qonic Systems.',
)
export default function Services() {
  return (
    <>
      <Intro
        title="What are you working on?"
        page="Practices"
        path="/services"
        blurb="Find the right specialist for a platform decision, a delivery milestone or a service that needs ongoing support."
      />
      <Practices overview />
      <section className="work">
        <div className="wrap block-space split">
          <div>
            <div className="kicker">Across practices</div>
            <h2>When systems meet</h2>
          </div>
          <div>
            <p className="lead">
              A workflow rarely stops at a platform boundary. We map who owns the data, test the handoff
              and agree on recovery before the first release.
            </p>
            <Flow steps={['Map ownership', 'Test integration', 'Rehearse recovery']} />
          </div>
        </div>
      </section>
      <Callout />
    </>
  )
}
