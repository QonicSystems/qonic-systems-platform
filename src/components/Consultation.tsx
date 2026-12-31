'use client'
import { useSearchParams } from 'next/navigation'
import { useState, useRef, Suspense } from 'react'
import type { FormEvent } from 'react'
import Link from 'next/link'
import { ArrowUpRight, Check, CircleCheck } from 'lucide-react'
import { choices, models, platforms, uncertain, timelines } from '@/lib/options'
import { modelOptions, validate, type Problems } from '@/lib/enquiry'
import { email } from '@/lib/site'
import { signal } from '@/lib/events'
import { usePractice } from './PracticeGrid'
export function Consultation({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? 'h1' : 'h2'
  return (
    <section className={'consultation ' + (standalone ? 'standalone' : '')} id="contact" tabIndex={-1}>
      <div className="wrap block-space split">
        <div>
          <div className="kicker">Free architecture consultation</div>
          <Heading>What’s slowing your team down?</Heading>
          <p className="lead">
            Bring one technical decision to the call. Talk through the options, risks and a practical
            next step with a senior specialist.
          </p>
          <a className="inline-link" href={'mailto:' + email}>
            {email}
            <ArrowUpRight />
          </a>
        </div>
        <Suspense fallback={<p role="status">Loading consultation form…</p>}>
          <Prefill />
        </Suspense>
      </div>
    </section>
  )
}
function Prefill() {
  const params = useSearchParams()
  const practice = usePractice()
  const model = models.find((m) => m.slug === params.get('model'))?.title
  return <RequestForm key={model} practice={practice} model={model} />
}

function RequestForm({ practice, model }: { practice: string; model?: string }) {
  const [selection, select] = useState<string[] | null>(null)
  const selected = selection ?? (practice ? [practice] : [])
  const [problems, setProblems] = useState<Problems>({})
  const [notice, setNotice] = useState('')
  const [state, setState] = useState<'idle' | 'sending' | 'received' | 'preview'>('idle')
  const pending = useRef(false)
  const started = useRef(false)
  const status = useRef<HTMLDivElement>(null)
  const form = useRef<HTMLFormElement>(null)
  function report(errors: Problems) {
    setProblems(errors)
    const field = Object.keys(errors)[0]
    requestAnimationFrame(() =>
      form.current?.querySelector<HTMLElement>('[name="' + field + '"]')?.focus(),
    )
  }
  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending.current) return
    const fd = new FormData(event.currentTarget)
    const payload = {
      stack: selected,
      model: String(fd.get('model')),
      timeline: String(fd.get('timeline')),
      email: String(fd.get('email')).trim(),
    }
    const errors = validate(payload)
    setNotice('')
    if (Object.keys(errors).length) {
      report(errors)
      return
    }
    setProblems({})
    pending.current = true
    setState('sending')
    try {
      const res = await fetch('/api/consultation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...payload, website: fd.get('website') }),
        signal: AbortSignal.timeout(22000),
      })
      const result = await res.json()
      if (!res.ok) {
        signal('consultation_failed')
        setState('idle')
        if (result.errors) {
          report(result.errors)
          return
        }
        setNotice(
          res.status === 429
            ? 'Too many attempts. Please wait a few minutes or email us directly.'
            : 'We couldn’t send your request. Please retry or use the email link.',
        )
        return
      }
      if (!result.preview && result.ok !== true) throw new Error('No delivery confirmation')
      signal(result.preview ? 'consultation_preview' : 'consultation_received')
      setState(result.preview ? 'preview' : 'received')
      requestAnimationFrame(() => status.current?.focus())
    } catch {
      signal('consultation_failed')
      setNotice('We couldn’t confirm delivery. Please check your connection or contact us by email.')
      setState('idle')
    } finally {
      pending.current = false
    }
  }
  if (state === 'received' || state === 'preview')
    return (
      <div ref={status} role="status" tabIndex={-1} className="result">
        <CircleCheck size={32} />
        <h3>{state === 'preview' ? 'Local preview complete' : 'Request received'}</h3>
        <p>
          {state === 'preview'
            ? 'The form passed validation. This preview does not send emails or book meetings.'
            : 'We’ll email you to arrange a time for your consultation.'}
        </p>
        <button
          type="button"
          className="inline-link"
          onClick={() => {
            setState('idle')
            started.current = false
            select(null)
            requestAnimationFrame(() => form.current?.querySelector('input')?.focus())
          }}
        >
          Start another request <ArrowUpRight />
        </button>
      </div>
    )
  return (
    <form
      ref={form}
      onSubmit={send}
      noValidate
      aria-label="Request a free consultation"
      onChange={(e) => {
        if (!started.current) {
          started.current = true
          signal('consultation_started')
        }
        const key = e.target.getAttribute('name') ?? ''
        setProblems((old) => ({ ...old, [key]: undefined }))
        setNotice('')
      }}
    >
      <fieldset disabled={state === 'sending'}>
        <legend>
          Tech stack <span>Choose all that apply</span>
        </legend>
        <div className="options">
          {[...choices, uncertain].map((slug) => (
            <label key={slug}>
              <input
                type="checkbox"
                name="stack"
                value={slug}
                checked={selected.includes(slug)}
                aria-invalid={!!problems.stack}
                aria-describedby={problems.stack ? 'stack-error' : undefined}
                onChange={(e) =>
                  select(
                    !e.target.checked
                      ? selected.filter((v) => v !== slug)
                      : slug === uncertain
                        ? [slug]
                        : [...selected.filter((v) => v !== uncertain), slug],
                  )
                }
              />
              <span>
                {selected.includes(slug) && <Check size={15} />}
                {slug === uncertain ? slug : platforms[slug as keyof typeof platforms]}
              </span>
            </label>
          ))}
        </div>
        {problems.stack && (
          <p className="error" id="stack-error">
            {problems.stack}
          </p>
        )}
        <div className="form-pair">
          {(['model', 'timeline'] as const).map((k) => (
            <label key={k}>
              {k === 'model' ? 'Engagement type' : 'Timeline'}
              <select
                name={k}
                required
                defaultValue={k === 'model' ? (model ?? '') : ''}
                aria-invalid={!!problems[k]}
                aria-describedby={problems[k] ? k + '-error' : undefined}
              >
                <option value="" disabled>
                  {k === 'model' ? 'Choose a model' : 'Choose a timeline'}
                </option>
                {(k === 'model' ? modelOptions : timelines).map((opt) => (
                  <option key={opt}>{opt}</option>
                ))}
              </select>
              {problems[k] && (
                <span className="error" id={k + '-error'}>
                  {problems[k]}
                </span>
              )}
            </label>
          ))}
        </div>
        <label>
          Work email
          <input
            type="email"
            name="email"
            required
            maxLength={254}
            autoComplete="email"
            placeholder="you@company.com"
            aria-invalid={!!problems.email}
            aria-describedby={problems.email ? 'email-error' : undefined}
          />
        </label>
        {problems.email && (
          <p className="error" id="email-error">
            {problems.email}
          </p>
        )}
        <input
          type="text"
          name="website"
          autoComplete="off"
          aria-hidden
          tabIndex={-1}
          className="trap"
        />
        <p className="privacy">
          We’ll use your details to respond to this request. <Link href="/privacy">Privacy notice</Link>
        </p>
        <button type="submit" className="action night">
          {state === 'sending' ? 'Sending…' : 'Request my free consultation'}
          <ArrowUpRight />
        </button>
      </fieldset>
      {notice && (
        <p className="error" role="alert">
          {notice} <a href={'mailto:' + email}>{email}</a>
        </p>
      )}
    </form>
  )
}
