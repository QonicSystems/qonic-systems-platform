import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { NextResponse, type NextRequest } from 'next/server'

// Keep the product preview independent when both domains use one Next deployment.
export async function proxy(request: NextRequest) {
  const host = request.headers.get('host')?.split(':')[0].toLowerCase()
  if (host !== 'shutterpact.qonicsystems.com' && host !== 'shutterpact.qonicsystems.localhost')
    return NextResponse.next()
  if (request.nextUrl.pathname === '/favicon.svg')
    return NextResponse.rewrite(new URL('/shutterpact/favicon.svg', request.url))
  const html = await readFile(join(process.cwd(), 'public', 'shutterpact', 'index.html'), 'utf8')
  return new NextResponse(html, {
    status: 503,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Retry-After': '3600',
      'X-Robots-Tag': 'noindex',
    },
  })
}
