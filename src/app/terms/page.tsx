import { Intro } from '@/components/Frame'
import { meta, email } from '@/lib/site'
export const metadata = meta(
  '/terms',
  'Website Terms',
  'Terms for using the Qonic Systems website, architecture examples and consultation request service.',
)
export default function Page() {
  return (
    <>
      <Intro
        path="/terms"
        title="Website terms"
        page="Qonic Systems"
        blurb="Using our website and requesting an architecture consultation."
      />
      <section className="wrap article block-space">
        <h2>Project examples</h2>
        <p>
          Our examples illustrate possible designs and ways to measure performance. Actual scope,
          outcomes, delivery dates and fees depend on the project and its written agreement.
        </p>
        <h2>Consultations</h2>
        <p>
          The first architecture consultation is free. Sending a request starts a conversation. A meeting
          is confirmed when we agree on a time with you.
        </p>
        <h2>Use of this site</h2>
        <p>
          Please use the enquiry form for genuine requests and respect the rights of the people and
          companies whose names and technologies appear here. Product names belong to their respective
          owners. Contact <a href={'mailto:' + email}>{email}</a> with questions about these terms.
        </p>
      </section>
    </>
  )
}
