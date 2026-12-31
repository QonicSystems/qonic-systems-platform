import Image from 'next/image'
import Link from 'next/link'
import { ArrowDown, ArrowUpRight, ArrowRight } from 'lucide-react'
import { choices, platforms } from '@/lib/options'
import { email, origin } from '@/lib/site'
import { Brand } from './Brand'

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <Brand />
            <p>
              Enterprise technology consulting
              <br />
              and independent product development.
            </p>
            <a href={'mailto:' + email}>
              {email} <ArrowUpRight size={16} />
            </a>
          </div>
          <div>
            <h2>Practices</h2>
            {choices.map((k) => (
              <Link key={k} href={'/services/' + k}>
                {platforms[k]}
              </Link>
            ))}
          </div>
          <div>
            <h2>Company</h2>
            <Link href="/about">About Qonic</Link>
            <Link href="/engagements">Engagements</Link>
            <Link href="/work">Our work</Link>
            <Link href="/consultation">Contact</Link>
          </div>
          <div>
            <h2>Ventures</h2>
            <Link href="/ventures">
              ShutterPact <ArrowRight size={15} />
            </Link>
          </div>
        </div>
        <div className="legal flex flex-wrap items-center">
          <span>© {new Date().getFullYear()} Qonic Systems</span>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </div>
      </div>
    </footer>
  )
}

export function Schema({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c'),
      }}
    />
  )
}

type IntroProps = {
  page: string
  title: string
  blurb: string
  path: string
  art?: 'arc' | 'edge' | 'lens'
  action?: string
  href?: string
}
export function Intro({ page, title, blurb, path, art = 'arc', action, href }: IntroProps) {
  // Native anchors scroll again even when the URL already contains the same fragment.
  const samePage = href?.startsWith('#')
  const ActionLink = samePage ? 'a' : Link
  const crumbs = [
    ['Home', '/'],
    ...(path.startsWith('/services/') ? [['Practices', '/services']] : []),
    [page, path],
  ]
  return (
    <section className="intro dark">
      <Image
        className="backdrop"
        src={'/images/' + art + '.png'}
        fill
        sizes="(max-width: 760px) 210vw, 100vw"
        alt=""
        preload
        quality={86}
      />
      <div className="wrap relative">
        <Schema
          data={{
            '@type': 'BreadcrumbList',
            itemListElement: crumbs.map(([name, route], idx) => ({
              '@type': 'ListItem',
              name,
              position: idx + 1,
              item: origin + route,
            })),
          }}
        />
        <div className="kicker">
          {path.startsWith('/services/') ? (
            <>
              <Link href="/services">Practices</Link>
              <span>/</span>
            </>
          ) : null}
          {page}
        </div>
        <h1>{title}</h1>
        <p>{blurb}</p>
        {action && href && (
          <ActionLink className="action" href={href}>
            {action}
            {samePage ? <ArrowDown /> : <ArrowUpRight />}
          </ActionLink>
        )}
      </div>
    </section>
  )
}
export function Callout({
  href = '/consultation',
  title = 'What are you planning next?',
  action = 'Book a free consultation',
}: {
  href?: string
  title?: string
  action?: string
}) {
  return (
    <section className="callout">
      <div className="wrap flex flex-wrap items-center justify-between gap-6">
        <h2>{title}</h2>
        <Link className="action night" href={href}>
          {action}
          <ArrowUpRight />
        </Link>
      </div>
    </section>
  )
}
