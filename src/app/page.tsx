import { Showcase } from '@/components/Showcase'
import { Principles } from '@/components/Principles'
import { Practices, Advantage, Engagements, Work, Venture } from '@/components/Sections'
import { Consultation } from '@/components/Consultation'
import { meta } from '@/lib/site'
export const metadata = meta(
  '/',
  'Enterprise IT Consulting & AEM Services',
  'Work directly with senior architects across Adobe Experience Cloud, Salesforce, ServiceNow and cloud integration. Explore Qonic Systems and our product studio.',
)
export default function Home() {
  return (
    <>
      <Showcase />
      <Principles />
      <Practices />
      <Advantage />
      <Engagements />
      <Work />
      <Venture />
      <Consultation />
    </>
  )
}
