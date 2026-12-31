'use client'
import { email } from '@/lib/site'
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <section className="intro dark">
      <div className="wrap">
        <h1>We couldn’t load this page.</h1>
        <p>
          Try again or email{' '}
          <a className="copy-link" href={'mailto:' + email}>
            {email}
          </a>
          .
        </p>
        <button className="action" onClick={() => reset()}>
          Try again
        </button>
      </div>
    </section>
  )
}
