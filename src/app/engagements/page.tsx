import { Intro, Callout } from '@/components/Frame'
import { Advantage, Engagements } from '@/components/Sections'
import { meta } from '@/lib/site'
export const metadata = meta(
  '/engagements',
  'Engagement Models & Pricing',
  'Compare dedicated pods, fixed-price delivery, senior specialists, architecture reviews and managed support. See what shapes each quote.',
)
export default function Page() {
  return (
    <>
      <Intro
        title="See what shapes your quote."
        page="Engagements"
        path="/engagements"
        art="edge"
        blurb="Work directly with the technical lead who scopes your project. Fewer management layers leave more of the budget for engineering."
        href="#models"
        action="Compare engagement models"
      />
      <Engagements full />
      <Advantage />
      <section className="wrap split block-space">
        <h2>Before you sign</h2>
        <div>
          <p className="lead">
            We separate engineering effort from expenses, licences and third-party costs. Each proposal
            identifies the people doing the work, the rate or milestone fee, and the assumptions that
            could change the estimate.
          </p>
          <p className="lead">
            For a migration, that means defining which workloads move, who validates the data and how
            much post-release cover you need. Changes require your approval.
          </p>
        </div>
      </section>
      <Callout />
    </>
  )
}
