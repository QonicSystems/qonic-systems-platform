import nodemailer from 'nodemailer'
import { validate, type Enquiry } from '@/lib/enquiry'
import { platforms, uncertain } from '@/lib/options'
import { email } from '@/lib/site'

// Per-instance backstop. Apply a shared IP limit at the edge for multi-instance hosting.
const requests = new Map<string, { until: number; count: number }>()
function throttle(key: string) {
  const now = Date.now()
  for (const [k, v] of requests) if (v.until <= now) requests.delete(k)
  const record = requests.get(key) ?? { until: now + 300000, count: 0 }
  if (requests.size >= 4096 || record.count >= 6) return true
  record.count++
  requests.set(key, record)
  return false
}

export async function POST(request: Request) {
  const fail = (status: number) => Response.json({ ok: false }, { status })
  const origin = request.headers.get('origin')
  const protocol = request.headers.get('x-forwarded-proto') || new URL(request.url).protocol.slice(0, -1)
  if (origin && origin !== protocol + '://' + request.headers.get('host')) return fail(403)
  if (request.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json')
    return fail(415)
  if (!request.body || Number(request.headers.get('content-length')) > 4096) return fail(413)
  let data: Enquiry & { website?: string }
  try {
    const reader = request.body.getReader()
    const decoder = new TextDecoder()
    let content = '',
      bytes = 0
    while (true) {
      const { value, done } = await reader.read()
      if (done) break
      bytes += value.length
      if (bytes > 4096) {
        await reader.cancel()
        return fail(413)
      }
      content += decoder.decode(value, { stream: true })
    }
    data = JSON.parse(content + decoder.decode())
  } catch {
    return fail(400)
  }
  if (!data || typeof data !== 'object' || data.website) return fail(400)
  const errors = validate(data)
  if (Object.keys(errors).length) return Response.json({ errors }, { status: 422 })
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'local'
  if (throttle('source:' + ip) || throttle('address:' + data.email.toLowerCase())) return fail(429)
  if (process.env.CONSULTATION_PREVIEW === '1') return Response.json({ preview: true })
  const {
    SMTP_HOST,
    SMTP_PORT = '587',
    SMTP_USER,
    SMTP_PASSWORD,
    MAIL_FROM,
    CONSULTATION_TO,
  } = process.env
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASSWORD || !MAIL_FROM) return fail(503)
  const transport = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: SMTP_PORT === '465',
    requireTLS: true,
    auth: { user: SMTP_USER, pass: SMTP_PASSWORD },
    connectionTimeout: 6000,
    greetingTimeout: 6000,
    socketTimeout: 10000,
  })
  try {
    const stack = data.stack.map((k) => (k === uncertain ? k : platforms[k as keyof typeof platforms]))
    const result = await transport.sendMail({
      from: MAIL_FROM,
      to: CONSULTATION_TO || email,
      replyTo: data.email,
      subject: 'Architecture consultation request',
      text: [
        'Platforms: ' + stack.join(', '),
        'Engagement: ' + data.model,
        'Timeline: ' + data.timeline,
        'Email: ' + data.email,
      ].join('\n'),
    })
    if (!result.accepted.length) return fail(502)
    return Response.json({ ok: true })
  } catch {
    return fail(502)
  }
}
