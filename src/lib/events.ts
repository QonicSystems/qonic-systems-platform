import type { Practice } from './options'

type EventName =
  | 'practice_selected'
  | 'consultation_started'
  | 'consultation_received'
  | 'consultation_failed'
  | 'consultation_preview'

// Listen locally or attach a consent-aware adapter. No visitor details leave the page here.
export function signal(event: EventName, practice?: Practice | 'all') {
  window.dispatchEvent(new CustomEvent('qonic:engagement', { detail: { event, practice } }))
}
