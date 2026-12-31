import { type Practice } from './options'

type Service = [name: string, detail: string, deliverable: string]
type Profile = {
  summary: string
  lead: string
  intro: string
  steps: Service[]
  decision: string
  example: string
  flow: string[]
  cta: string
}
export const practices: Record<Practice, Profile> = {
  'adobe-experience-cloud': {
    summary: 'Build publishing systems that connect content, approvals and measurement.',
    lead: 'Give authors a faster route from draft to publication.',
    intro:
      'Move complex sites and assets to the cloud, bring reviews into Workfront and track what happens after a release.',
    steps: [
      [
        'AEM Sites, Assets & Cloud Service',
        'Identify components that depend on custom code, clean up duplicate assets and rehearse the move to AEM as a Cloud Service (AEMaaCS).',
        'Component inventory, DAM metadata map and phased cutover plan',
      ],
      [
        'AEM Forms',
        'Replace PDF handoffs with accessible forms, automated reviews and document generation. Test the exception paths as well as successful submissions.',
        'Validated forms, document templates and workflow tests',
      ],
      [
        'Edge Delivery Services',
        'Pilot composable authoring and reusable blocks on a real page type. Check publishing effort and Core Web Vitals before expanding.',
        'Block library, authoring guide and performance budget',
      ],
      [
        'Adobe Workfront',
        'Give marketing teams one path for briefs, creative review and sign-off. Connect approved assets to the publishing workflow.',
        'Intake forms, approval rules and an exception queue',
      ],
      [
        'Adobe Analytics',
        'Define events and tagging for AEM journeys. Check attribution, consent boundaries and data quality before using signals for personalisation.',
        'Tracking plan, test results and personalisation criteria',
      ],
    ],
    decision: 'Which pages should move first?',
    example:
      'Try Edge Delivery on a frequently updated campaign page. Keep more complex, authenticated journeys on existing AEM Sites templates until the pilot meets performance and accessibility targets.',
    flow: ['Author in AEM', 'Review in Workfront', 'Publish at the edge'],
    cta: 'Discuss your Adobe project',
  },
  salesforce: {
    summary: 'Connect customer records across sales, service and the systems behind them.',
    lead: 'Give sales and service teams the same customer record.',
    intro:
      'Resolve conflicting data ownership and design a Salesforce implementation around the people who maintain each record.',
    steps: [
      [
        'Implementation & customisation',
        'Map business decisions to objects, access rules and automation. Remove fields and flows that duplicate work.',
        'Configured org, permissions matrix and acceptance tests',
      ],
      [
        'Multi-cloud integration',
        'Identify the source of truth for each field across clouds and back-office systems. Handle late updates and failed messages explicitly.',
        'Ownership map, API contracts and reconciliation rules',
      ],
      [
        'Release engineering & managed support',
        'Test changes in a sandbox and put a repeatable release path in place. Define how administrators and engineers share incidents.',
        'Deployment checks, rollback guide and support plan',
      ],
    ],
    decision: 'Which system can change a customer address?',
    example:
      'Let service agents request an update in Salesforce. Validate the change in the billing system before publishing a confirmed address back to both teams. Mark pending requests clearly to prevent duplicate updates.',
    flow: ['Capture a change', 'Validate ownership', 'Sync the record'],
    cta: 'Plan a Salesforce project',
  },
  servicenow: {
    summary: 'Route service requests and incidents to the people who can resolve them.',
    lead: 'Give each service request a clear owner.',
    intro:
      'Connect enterprise service portals, workflow automation and operational data so a request retains its context from intake to resolution.',
    steps: [
      [
        'IT service management',
        'Follow an incident or change from first contact to closure. Set routing and approvals around actual decision owners.',
        'Service catalogue, assignment rules and escalation paths',
      ],
      [
        'IT operations management',
        'Map infrastructure to business services so teams can trace an alert to the work it affects.',
        'Service dependency map and alert correlation rules',
      ],
      [
        'Portals & automation',
        'Replace email chains with accessible request forms, status visibility and automated fulfilment across systems.',
        'Portal journeys, approval workflows and integration tests',
      ],
    ],
    decision: 'Should every alert create a ticket?',
    example:
      'Group related alerts against the affected service before opening an incident. Keep a direct path for critical events and route unrecognised alerts to a named triage owner.',
    flow: ['Identify service', 'Route incident', 'Confirm resolution'],
    cta: 'Review a ServiceNow workflow',
  },
  'cloud-integration': {
    summary: 'Modernise legacy workloads and move between clouds with a tested rollback plan.',
    lead: 'Move critical workloads with a way back.',
    intro:
      'Test the riskiest interface first. Agree on the cutover window, signals for rollback and who owns the service after migration.',
    steps: [
      [
        'Architecture health checks',
        'Find hidden dependencies, brittle integrations and single points of failure across public and private infrastructure.',
        'Current-state map and prioritised risk register',
      ],
      [
        'Cloud migration & modernisation',
        'Move in testable waves. Isolate legacy integrations behind stable APIs and rehearse recovery before moving live traffic.',
        'Target design, migration waves and rollback checklist',
      ],
      [
        'Performance & managed services',
        'Measure latency under representative load. Tune critical paths and give support teams actionable alerts.',
        'Load-test baseline, monitoring plan and operating guide',
      ],
    ],
    decision: 'What would stop a cutover?',
    example:
      'Mirror a small slice of traffic and compare error rates and response times. Agree on a threshold in advance. If the new path crosses it, switch traffic back before moving the next workload.',
    flow: ['Map dependencies', 'Rehearse recovery', 'Move traffic'],
    cta: 'Assess a cloud migration',
  },
}
export const examples = [
  {
    slug: 'publishing',
    title: 'Publishing a campaign without a release ticket',
    platform: 'Adobe Experience Cloud',
    practice: 'adobe-experience-cloud',
    problem: 'A regional marketing team needs an engineering release for each campaign update.',
    solution:
      'Use reusable Edge Delivery blocks, keep approved media in AEM Assets and route sign-off through Workfront.',
    measure:
      'Compare median time from approval to publication for similar campaigns before and after the pilot.',
    flow: ['AEM Assets', 'Workfront', 'Edge Delivery'],
  },
  {
    slug: 'escalations',
    title: 'Keeping an escalation with its owner',
    platform: 'Salesforce + ServiceNow',
    practice: 'servicenow',
    problem:
      'Agents copy cases between systems, losing context and sometimes opening duplicate incidents.',
    solution:
      'Link each case and incident with a shared identifier. Assign one system to each status and make failed updates safe to retry.',
    measure:
      'Compare the share of escalations assigned correctly on the first attempt across matched periods.',
    flow: ['Salesforce case', 'Shared ID', 'ServiceNow'],
  },
] as const
