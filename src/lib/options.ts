export const platforms = {
  'adobe-experience-cloud': 'Adobe Experience Cloud',
  salesforce: 'Salesforce',
  servicenow: 'ServiceNow',
  'cloud-integration': 'Cloud & Integration',
} as const
export type Practice = keyof typeof platforms
export const choices = Object.keys(platforms) as Practice[]
export const models = [
  {
    slug: 'dedicated-pod',
    title: 'Dedicated pod',
    fit: 'A roadmap with changing priorities',
    terms: 'Reserved capacity per month',
    body: 'Work with the same architect and engineers across releases. You set the order of work. The pod owns implementation, test coverage and a demo at the end of each cycle.',
  },
  {
    slug: 'fixed-price',
    title: 'Fixed-price project',
    fit: 'A defined release or migration',
    terms: 'Fixed fees by milestone',
    body: 'Agree on scope, dependencies and acceptance tests before delivery starts. We price changes separately so you can decide what belongs in this release.',
  },
  {
    slug: 'specialist',
    title: 'On-demand senior specialist',
    fit: 'A specific gap in your team',
    terms: 'Hourly or daily rate with a cap',
    body: 'Bring an architect or engineer into your existing team. Your lead owns priorities. We agree on availability, a spending cap and what the specialist will hand over.',
  },
  {
    slug: 'advisory',
    title: 'Advisory & audits',
    fit: 'A decision before you invest',
    terms: 'Fixed review fee',
    body: 'Share the current design and its constraints. Get a written recommendation, alternatives, risks and a sequenced plan your own engineers can act on.',
  },
  {
    slug: 'support',
    title: 'Managed support',
    fit: 'Ongoing operations after release',
    terms: 'Retainer with agreed coverage',
    body: 'Define support hours, incident priorities, response targets and escalation contacts. Review recurring faults and agree which fixes will reduce support work.',
  },
]
export const timelines = [
  'As soon as possible',
  'Within 30 days',
  '1–3 months',
  'Later than 3 months',
  'Just exploring',
]
export const uncertain = 'Not sure yet'
