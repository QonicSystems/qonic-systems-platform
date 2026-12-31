import type { Metadata } from 'next'
import '@fontsource-variable/dm-sans/wght.css'
import '@fontsource/ibm-plex-mono/latin-500.css'
import './globals.css'
import { Header } from '@/components/Header'
import { Footer, Schema } from '@/components/Frame'
import { origin, email } from '@/lib/site'

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: { default: 'Qonic Systems', template: '%s | Qonic Systems' },
  description:
    'Enterprise IT consulting, hands-on architecture and product development at Qonic Systems.',
}
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#content" className="skip">
          Skip to content
        </a>
        <Schema
          data={{
            '@type': 'Organization',
            '@id': origin + '/#company',
            name: 'Qonic Systems',
            url: origin,
            logo: origin + '/brand/logo.svg',
            email,
          }}
        />
        <Header />
        <main id="content">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
