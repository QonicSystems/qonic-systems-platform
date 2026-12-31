import type { Metadata } from 'next'
export const origin = 'https://qonicsystems.com'
export const email = 'hello@qonicsystems.com'
export const product = process.env.NEXT_PUBLIC_SHUTTERPACT_URL || 'https://shutterpact.qonicsystems.com/'
export function meta(path: string, title: string, description: string): Metadata {
  return {
    title: path === '/' ? title + ' | Qonic Systems' : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      url: path,
      siteName: 'Qonic Systems',
      title: title + ' | Qonic Systems',
      description,
      images: ['/images/edge.png'],
    },
  }
}
