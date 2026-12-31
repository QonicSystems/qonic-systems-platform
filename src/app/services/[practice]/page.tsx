import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight } from 'lucide-react'
import { Intro, Callout, Schema } from '@/components/Frame'
import { Flow } from '@/components/Sections'
import { choices, platforms } from '@/lib/options'
import { practices } from '@/lib/practices'
import { meta, origin } from '@/lib/site'
export const generateStaticParams = () => choices.map((practice) => ({ practice }))
type Props = { params: Promise<{ practice: string }> }
function practiceFrom(value: string) {
  return choices.find((key) => key === value) ?? notFound()
}
export async function generateMetadata({ params }: Props) {
  const key = practiceFrom((await params).practice)
  return meta('/services/' + key, platforms[key] + ' Consulting', practices[key].summary)
}
export default async function Practice({ params }: Props) {
  const k = practiceFrom((await params).practice),
    p = practices[k],
    path = '/services/' + k,
    href = '/consultation?practice=' + k
  return (
    <>
      <Schema
        data={{
          '@type': 'Service',
          serviceType: platforms[k],
          description: p.summary,
          provider: { '@id': origin + '/#company' },
          url: origin + path,
        }}
      />
      <Intro
        path={path}
        page={platforms[k]}
        title={p.lead}
        blurb={p.intro}
        art={k === 'adobe-experience-cloud' || k === 'servicenow' ? 'arc' : 'edge'}
        href={href}
        action={p.cta}
      />
      <section className="wrap block-space">
        <div className="kicker">{platforms[k]}</div>
        <h2>Services & deliverables</h2>
        <div className="services">
          {p.steps.map(([title, body, result], i) => (
            <article key={title}>
              <span className="mono">0{i + 1}</span>
              <h3>{title}</h3>
              <div>
                <p>{body}</p>
                <h4>What you receive</h4>
                <p>{result}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="advantage">
        <div className="wrap block-space split">
          <div>
            <div className="kicker">Example decision</div>
            <h2>{p.decision}</h2>
          </div>
          <div>
            <p className="lead">{p.example}</p>
            <Flow steps={p.flow} />
            <Link href="/engagements" className="inline-link">
              Compare engagement models <ArrowRight />
            </Link>
          </div>
        </div>
      </section>
      <Callout title="Bring us your brief." action={p.cta} href={href} />
    </>
  )
}
