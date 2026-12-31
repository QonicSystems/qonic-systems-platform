'use client'
import { useSyncExternalStore } from 'react'
import Link from 'next/link'
import { signal } from '@/lib/events'
import { ArrowUpRight } from 'lucide-react'
import { choices, platforms, type Practice } from '@/lib/options'

const listen = (notify: () => void) => {
  window.addEventListener('popstate', notify)
  window.addEventListener('practice-change', notify)
  return () => {
    window.removeEventListener('popstate', notify)
    window.removeEventListener('practice-change', notify)
  }
}
export function currentPractice() {
  const key = new URLSearchParams(location.search).get('practice')
  return choices.find((x) => x === key) ?? ''
}
export function usePractice() {
  return useSyncExternalStore(listen, currentPractice, () => '')
}

const segments = {
  'adobe-experience-cloud': [
    'M90 14 149 44 90 74 31 44Z',
    'M31 61 90 91 149 61 149 77 90 107 31 77Z',
    'M31 92 90 122 149 92 149 107 90 137 31 107Z',
  ],
  salesforce: [
    'M90 12 160 53 90 94 20 53Z',
    'M20 53 90 94 90 143 20 102Z',
    'M90 94 160 53 160 102 90 143Z',
  ],
  servicenow: [
    'M16 73 48 55 80 73 48 91Z M16 73V109L48 127 80 109V73 M48 91V127 M100 40 132 22 164 40 132 58Z M100 40V76L132 94 164 76V40 M132 58V94',
    'M48 45V22H82 M74 14L82 22 74 30 M132 104V127H98 M106 119 98 127 106 135',
    'M16 73 48 55 80 73 48 91Z M100 40 132 22 164 40 132 58Z',
  ],
  'cloud-integration': [
    'M90 10 156 45 90 80 24 45Z',
    'M90 80 156 45V101L90 136 24 101V45M90 80V136',
    'M24 72 90 37 156 72 90 108Z',
  ],
}
export function Diagram({ slug }: { slug: Practice }) {
  return (
    <svg
      className="diagram"
      viewBox="0 0 180 150"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
      aria-hidden
    >
      <path
        d="M0 91 170 0M0 55 180 150M0 150 180 55M180 91 10 0M90 0V150"
        opacity=".25"
        strokeDasharray="3 4"
        strokeWidth="1"
      />
      {segments[slug].map((d, i) => (
        <path key={d} d={d} fill={i === choices.indexOf(slug) % 3 ? 'var(--gold)' : 'none'} />
      ))}
      {slug === 'salesforce' &&
        [15, 29, 43].map((y) => <path key={y} d={`M20 ${53 + y}l70 41 70-41`} />)}
    </svg>
  )
}

export function PracticeGrid({ summaries }: { summaries: Record<string, string> }) {
  const active = usePractice()
  function select(slug: Practice | '') {
    if (slug === active) return
    signal('practice_selected', slug || 'all')
    const url = new URL(location.href)
    if (slug) url.searchParams.set('practice', slug)
    else url.searchParams.delete('practice')
    if (url.href !== location.href) window.history.pushState(null, '', url)
    window.dispatchEvent(new Event('practice-change'))
  }
  const visible = choices.filter((id) => !active || active === id)
  return (
    <>
      <div className="filters flex flex-wrap" role="group" aria-label="Filter technology practices">
        {(['', ...choices] as const).map((slug) => (
          <button key={slug} type="button" aria-pressed={active === slug} onClick={() => select(slug)}>
            {slug ? platforms[slug] : 'All practices'}
          </button>
        ))}
      </div>
      <div role="status" className="sr-only">
        {visible.length} {visible.length === 1 ? 'practice' : 'practices'} shown
      </div>
      <div className="practice-grid">
        {visible.map((k) => (
          <Link className="practice-card" href={'/services/' + k} key={k}>
            <div>
              <span className="mono">
                0{choices.indexOf(k) + 1}
                {k === choices[0] ? ' / Flagship' : ''}
              </span>
              <h3>{platforms[k]}</h3>
              <p>{summaries[k]}</p>
            </div>
            <Diagram slug={k} />
            <ArrowUpRight className="corner" aria-hidden />
          </Link>
        ))}
      </div>
    </>
  )
}
