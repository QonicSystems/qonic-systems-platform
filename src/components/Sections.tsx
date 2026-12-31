import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, ArrowUpRight, Plus } from 'lucide-react'
import { examples, practices } from '@/lib/practices'
import { choices, models } from '@/lib/options'
import { PracticeGrid } from './PracticeGrid'

export function Practices({ overview = false }: { overview?: boolean }) {
  return (
    <section className="block-space wrap" id="practices" tabIndex={-1}>
      <div className="kicker">Our expertise</div>
      <div className="section-line">
        <h2>Technology practices</h2>
        {!overview && (
          <Link className="inline-link" href="/services">
            All services <ArrowUpRight />
          </Link>
        )}
      </div>
      <PracticeGrid summaries={Object.fromEntries(choices.map((k) => [k, practices[k].summary]))} />
    </section>
  )
}
const comparison = [
  [
    'Cost',
    'We show rates by role, effort and any management fees.',
    'Check blended rates, overhead, minimum spend and exclusions.',
  ],
  [
    'Seniority',
    'Meet the senior specialists assigned to your project. You approve staffing changes.',
    'Ask who will do the work and how much time each lead commits.',
  ],
  [
    'Onboarding',
    'Your proposal includes the start date, access needs and first milestone.',
    'Compare start dates after staffing and access approvals.',
  ],
  [
    'Accountability',
    'A hands-on architect owns delivery and works directly with your decision maker.',
    'Check who owns delivery, signs off changes and handles escalations.',
  ],
]
export function Advantage() {
  return (
    <section id="approach" className="advantage">
      <div className="wrap block-space">
        <div className="kicker">Delivery standards</div>
        <h2>The Qonic advantage</h2>
        <p className="lead">
          Compare the people and the commitments behind each quote. A single technical lead handles
          architecture and delivery, reducing handoffs and management costs.
        </p>
        <table>
          <caption className="sr-only">
            Compare our approach with a traditional consultancy proposal
          </caption>
          <thead>
            <tr>
              <th scope="col">What to compare</th>
              <th scope="col">Qonic Systems</th>
              <th scope="col">Questions for a Big Four or Tier-1 firm</th>
            </tr>
          </thead>
          <tbody>
            {comparison.map(([key, ours, other]) => (
              <tr key={key}>
                <th scope="row">{key}</th>
                <td>
                  <span>Qonic Systems</span>
                  {ours}
                </td>
                <td>
                  <span>Big Four or Tier-1 proposal</span>
                  {other}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export function Engagements({ full = false }: { full?: boolean }) {
  return (
    <section id="models" className="wrap block-space split">
      <div>
        <div className="kicker">Engagement models</div>
        <h2>
          How we work
          <br />
          with you
        </h2>
        <p className="lead">
          Choose the level of responsibility you want us to take on, from a single review to a dedicated
          delivery team.
        </p>
        {!full && (
          <Link href="/engagements" className="inline-link">
            Compare engagement terms <ArrowRight />
          </Link>
        )}
      </div>
      <div className="model-list">
        {models.map((m, i) => (
          <details key={m.slug} id={m.slug} open={i === 0}>
            <summary>
              <span className="mono">0{i + 1}</span>
              {m.title}
              <Plus />
            </summary>
            <div>
              <p>{m.body}</p>
              <p>
                <strong>{m.terms}</strong>
              </p>
              <Link className="inline-link" href={'/consultation?model=' + m.slug}>
                Discuss this model <ArrowUpRight />
              </Link>
            </div>
          </details>
        ))}
      </div>
    </section>
  )
}
export function Flow({ steps }: { steps: readonly string[] }) {
  return (
    <ol className="flow">
      {steps.map((x, i) => (
        <li key={x}>
          {i > 0 && <ArrowRight aria-hidden />}
          {x}
        </li>
      ))}
    </ol>
  )
}
export function Work({ full = false }: { full?: boolean }) {
  return (
    <section id="examples" className="work">
      <div className="wrap block-space">
        <div className="kicker">Architecture examples</div>
        <div className="section-line">
          <h2>Inside the work</h2>
          {!full && (
            <Link className="inline-link" href="/work">
              See the decisions <ArrowRight />
            </Link>
          )}
        </div>
        <div className="cases">
          {examples.map((e, i) => (
            <article key={e.slug} id={e.slug}>
              <div className="case-head">
                <span className="mono">
                  Example 0{i + 1} &nbsp; / &nbsp; {e.platform}
                </span>
                <h3>{e.title}</h3>
                <Flow steps={e.flow} />
              </div>
              <div className="case-body">
                <p>{e.problem}</p>
                {full && (
                  <>
                    <h4>Architecture</h4>
                    <p>{e.solution}</p>
                    <h4>How to measure success</h4>
                    <p>{e.measure}</p>
                  </>
                )}
                <Link
                  className="inline-link"
                  href={full ? '/consultation?practice=' + e.practice : '/work#' + e.slug}
                >
                  {full ? 'Discuss a similar project' : 'Explore the solution'}
                  <ArrowUpRight />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
export function Venture() {
  return (
    <section className="venture" id="ventures">
      <Image src="/images/lens.png" alt="" fill sizes="100vw" className="backdrop" />
      <div className="wrap relative block-space">
        <div className="kicker">Product studio</div>
        <h2>ShutterPact</h2>
        <p className="lead">
          Our photography platform brings bookings, agreements and final delivery together for
          photographers and their clients.
        </p>
        <Link className="inline-link" href="/ventures">
          Discover our venture <ArrowRight />
        </Link>
      </div>
    </section>
  )
}
