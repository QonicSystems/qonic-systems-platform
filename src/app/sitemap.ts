import type { MetadataRoute } from 'next'
import { origin } from '@/lib/site'
import { choices } from '@/lib/options'
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    '',
    '/services',
    ...choices.map((k) => '/services/' + k),
    '/engagements',
    '/about',
    '/work',
    '/ventures',
    '/consultation',
    '/privacy',
    '/terms',
  ].map((path) => ({ url: origin + path }))
}
