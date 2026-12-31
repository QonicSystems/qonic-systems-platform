'use client'
import { useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
const features = [
  {
    tab: 'IT Consulting',
    label: 'Enterprise IT consulting',
    art: 'edge',
    first: 'The architect you meet',
    last: 'leads the work',
    copy: 'Work directly with senior engineers across Adobe, Salesforce, ServiceNow and cloud. Know your team, scope and rates from day one.',
    action: 'Book a free consultation',
    href: '#contact',
    other: 'Explore practices',
    to: '#practices',
  },
  {
    tab: 'Adobe Experience Cloud',
    label: 'Flagship practice',
    art: 'arc',
    first: 'From first draft',
    last: 'to published page',
    copy: 'Connect AEM, Workfront and Analytics so your teams can create, approve and measure content in one publishing workflow.',
    action: 'Explore Adobe services',
    href: '/services/adobe-experience-cloud',
    other: 'See the workflow',
    to: '/work#publishing',
  },
  {
    tab: 'Product ventures',
    label: 'Qonic ventures / ShutterPact',
    art: 'lens',
    first: 'Behind the scenes',
    last: 'of every shoot',
    copy: 'Our studio is building ShutterPact to help photographers and clients manage bookings, agreements and image delivery.',
    action: 'Discover ShutterPact',
    href: '/ventures',
    other: 'About Qonic',
    to: '/about',
  },
]
export function Showcase() {
  const [i, set] = useState(0)
  const touch = useRef<[number, number] | null>(null)
  const story = features[i]
  function step(delta: number) {
    set((current) => (current + delta + features.length) % features.length)
  }
  return (
    <section
      className="showcase dark"
      aria-label="Qonic Systems highlights"
      aria-roledescription="carousel"
      onTouchStart={(e) => {
        const p = e.touches[0]
        touch.current = e.touches.length === 1 ? [p.clientX, p.clientY] : null
      }}
      onTouchCancel={() => {
        touch.current = null
      }}
      onTouchEnd={(e) => {
        if (!touch.current || e.touches.length) return
        const p = e.changedTouches[0],
          dx = p.clientX - touch.current[0]
        if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(p.clientY - touch.current[1]) * 1.5)
          step(dx < 0 ? 1 : -1)
        touch.current = null
      }}
    >
      <div className="photograph">
        {features.map((item, k) => (
          <Image
            key={item.art}
            className={'backdrop ' + (i === k ? 'active' : '')}
            fill
            sizes="(max-width: 760px) 210vw, 100vw"
            fetchPriority={k === 0 ? undefined : 'low'}
            quality={86}
            preload={k === 0}
            alt=""
            src={'/images/' + item.art + '.png'}
          />
        ))}
      </div>
      <div className="wrap feature-frame">
        <div className="feature-message" aria-live="polite" aria-atomic>
          <div className="story-stack">
            {features.map((item, k) => {
              const Heading = k === i ? 'h1' : 'div'
              return (
                <div key={item.art} className={k === i ? 'entrance' : 'invisible'} aria-hidden={k !== i}>
                  <div className="kicker">{item.label}</div>
                  <Heading className="feature-title">
                    {item.first} <br />
                    {item.last}
                    <span className="period">.</span>
                  </Heading>
                  <p>{item.copy}</p>
                </div>
              )
            })}
          </div>
          <div className="feature-actions flex items-center flex-wrap">
            <Link className="action" href={story.href}>
              {story.action}
              <ArrowUpRight />
            </Link>
            <Link className="quiet-link" href={story.to}>
              {story.other}
              {story.to.startsWith('#') ? <ArrowDown /> : <ArrowRight />}
            </Link>
          </div>
        </div>
        <div className="feature-controls">
          <div className="subjects">
            {features.map((item, k) => (
              <button type="button" key={item.tab} aria-pressed={k === i} onClick={() => set(k)}>
                <span>0{k + 1}</span> {item.tab}
              </button>
            ))}
          </div>
          <div className="slider-keys">
            <button type="button" aria-label="Previous highlight" onClick={() => step(-1)}>
              <ArrowLeft />
            </button>
            <button type="button" aria-label="Next highlight" onClick={() => step(1)}>
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
