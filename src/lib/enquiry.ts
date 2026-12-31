import { models, choices, timelines, uncertain } from './options'

export type Enquiry = { stack: string[]; model: string; timeline: string; email: string }
export type Problems = Partial<Record<keyof Enquiry, string>>
export const modelOptions = [...models.map((m) => m.title), 'Help me decide']
export function validate(data: Enquiry) {
  const errors: Problems = {}
  if (
    !Array.isArray(data.stack) ||
    !data.stack.length ||
    data.stack.length > choices.length ||
    new Set(data.stack).size !== data.stack.length ||
    data.stack.some((s) => ![...choices, uncertain].includes(s)) ||
    (data.stack.includes(uncertain) && data.stack.length > 1)
  )
    errors.stack = 'Select at least one platform or choose “Not sure yet”.'
  if (!modelOptions.includes(data.model)) errors.model = 'Choose a model or select “Help me decide”.'
  if (!timelines.includes(data.timeline))
    errors.timeline = 'Choose a timeline, including “Just exploring” if needed.'
  if (
    typeof data.email !== 'string' ||
    data.email.length > 254 ||
    !/^[^\s@<>,;:"\\]+@[^\s@<>,;:"\\]+\.[^\s@<>,;:"\\]+$/u.test(data.email) ||
    /[\u0000-\u001F]/u.test(data.email)
  )
    errors.email = 'Enter a valid email address, such as name@company.com.'
  return errors
}
