import { Consultation } from '@/components/Consultation'
import { meta } from '@/lib/site'
export const metadata = meta(
  '/consultation',
  'Free Architecture Consultation',
  'Share your tech stack, timeline and delivery needs to arrange a free consultation with Qonic Systems.',
)
export default function Contact() {
  return <Consultation standalone />
}
