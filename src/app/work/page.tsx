import { Intro, Callout } from '@/components/Frame'
import { Work } from '@/components/Sections'
import { meta } from '@/lib/site'
export const metadata = meta(
  '/work',
  'Enterprise Architecture Examples',
  'Explore design decisions and ways to measure outcomes for Adobe publishing and integration between Salesforce and ServiceNow.',
)
export default function Page() {
  return (
    <>
      <Intro
        title="How a project takes shape."
        page="Our work"
        path="/work"
        blurb="Two illustrative projects show the trade-offs we would consider and the measures we would use to judge the result."
        href="#examples"
        action="View examples"
      />
      <Work full />
      <Callout title="Have a similar challenge?" />
    </>
  )
}
