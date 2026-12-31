import { Callout, Intro } from '@/components/Frame'
import { Flow } from '@/components/Sections'
import { meta, product } from '@/lib/site'
import { ArrowUpRight } from 'lucide-react'
export const metadata = meta(
  '/ventures',
  'Product Ventures · ShutterPact',
  'Explore the Qonic Systems product studio and ShutterPact, a photography platform for booking, agreements and delivery.',
)
export default function Page() {
  return (
    <>
      <Intro
        title="ShutterPact"
        page="Product ventures"
        path="/ventures"
        art="lens"
        blurb="Our product studio is building a shared workspace for photographers and their clients, from the first enquiry to the last image."
        href="#studio"
        action="Inside the product"
      />
      <section
        className="wrap split block-space"
        id="studio"
        tabIndex={-1}
        aria-labelledby="studio-title"
      >
        <div>
          <div className="kicker">In development</div>
          <h2 id="studio-title">One place for the whole shoot.</h2>
        </div>
        <div>
          <p className="lead">
            Booking a photographer can mean piecing together messages, quotes, contracts and file links.
            ShutterPact brings those decisions into a single record both sides can follow.
          </p>
          <Flow steps={['Choose a service', 'Agree the scope', 'Receive the work']} />
          <p>Qonic Systems designs and develops the platform.</p>
          <a href={product} className="inline-link mt-6">
            Visit the ShutterPact preview <ArrowUpRight />
          </a>
        </div>
      </section>
      <Callout
        title="Talk to the product team."
        href="mailto:hello@qonicsystems.com?subject=ShutterPact"
        action="Email the studio"
      />
    </>
  )
}
