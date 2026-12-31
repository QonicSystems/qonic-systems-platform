import { Intro } from '@/components/Frame'
import { meta, email } from '@/lib/site'
export const metadata = meta(
  '/privacy',
  'Privacy Notice',
  'How Qonic Systems handles consultation enquiries and website information.',
)
export default function Page() {
  return (
    <>
      <Intro
        path="/privacy"
        page="Qonic Systems"
        title="Privacy notice"
        blurb="How we handle information you share through this website."
      />
      <section className="wrap article block-space">
        <h2>Consultation enquiries</h2>
        <p>
          We use your email, platform selections, engagement preference and timing to respond to your
          request and arrange a conversation. Please keep sensitive information out of enquiries.
        </p>
        <h2>Processing and retention</h2>
        <p>
          Our hosting and email providers help us process requests. We temporarily count requests to
          limit abuse. The website has no persistent lead database. Delivered enquiries remain in our
          email system for follow-up and any required record keeping.
        </p>
        <h2>Contact and choices</h2>
        <p>
          To ask about your information, correct it or request deletion, email{' '}
          <a href={'mailto:' + email}>{email}</a>. Separate products and external sites may have their
          own privacy notices.
        </p>
      </section>
    </>
  )
}
