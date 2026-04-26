// Shared data model for the prototype. Everything is stateless/seeded.

const STAGES = [
  { key: 'idea',  name: 'Big Idea',      short: 'Idea',  num: '01' },
  { key: 'poc',   name: 'Proof of Concept', short: 'POC',  num: '02' },
  { key: 'mvp',   name: 'Minimum Viable Product', short: 'MVP', num: '03' },
  { key: 'scale', name: 'Launch',              short: 'Launch', num: '04' },
];

const STAGE_STEPS = {
  idea: [
    { id: 'i1', name: 'Problem framing',            status: 'done' },
    { id: 'i2', name: 'Value hypothesis',           status: 'done' },
    { id: 'i3', name: 'Data & model feasibility check', status: 'doing' },
    { id: 'i4', name: 'Initial risk tiering',       status: 'todo' },
    { id: 'i5', name: 'Intake submission',          status: 'todo' },
  ],
  poc: [
    { id: 'p1', name: 'Technical design review',    status: 'todo' },
    { id: 'p2', name: 'Data access request',        status: 'todo' },
    { id: 'p3', name: 'Prototype build',            status: 'todo' },
    { id: 'p4', name: 'POC evaluation',             status: 'todo' },
    { id: 'p5', name: 'POC gate review',            status: 'todo' },
  ],
  mvp: [
    { id: 'm1', name: 'Productionization plan',     status: 'todo' },
    { id: 'm2', name: 'Model risk assessment',      status: 'todo' },
    { id: 'm3', name: 'Pilot with users',           status: 'todo' },
    { id: 'm4', name: 'MVP gate review',            status: 'todo' },
  ],
  scale: [
    { id: 's1', name: 'Scale readiness review',     status: 'todo' },
    { id: 's2', name: 'Rollout & change mgmt',      status: 'todo' },
    { id: 's3', name: 'Ongoing monitoring setup',   status: 'todo' },
  ],
};

const COMMITTEES = [
  // Governing Bodies (4)
  { key: 'ethics',    name: 'AI Ethics Board',              type: 'governance', cadence: 'Bi-weekly', turnaround: '5 business days', lead: 'M. Okafor' },
  { key: 'risk',      name: 'Model Risk Committee',         type: 'governance', cadence: 'Weekly',    turnaround: '10 business days', lead: 'S. Rivera' },
  { key: 'arch',      name: 'Architecture Review Board',    type: 'governance', cadence: 'Weekly',    turnaround: '3 business days', lead: 'J. Park' },
  { key: 'port',      name: 'AI Portfolio Committee',       type: 'governance', cadence: 'Monthly',   turnaround: '2 weeks', lead: 'D. Almeida' },
  // Advisory Groups (3)
  { key: 'ai-adv',   name: 'AI Center of Excellence',      type: 'advisory',   cadence: 'Weekly office hours', turnaround: 'Same week', lead: 'P. Yamamoto' },
  { key: 'bus-adv',  name: 'Business Sponsor Forum',       type: 'advisory',   cadence: 'Monthly',             turnaround: '1 week', lead: 'C. Mensah' },
  { key: 'tech-adv', name: 'Technical Advisory Council',   type: 'advisory',   cadence: 'Bi-weekly',           turnaround: '3 business days', lead: 'L. Petrov' },
];

const STAGE_COMMITTEES = {
  idea:  ['port', 'ethics', 'ai-adv'],
  poc:   ['arch', 'risk', 'ai-adv', 'tech-adv'],
  mvp:   ['risk', 'ethics', 'bus-adv'],
  scale: ['risk', 'port'],
};

const PROJECTS = [
  {
    id: 'contract-copilot',
    name: 'Contract Review Copilot',
    owner: 'You (Priya Shah)',
    org: 'Legal Operations',
    stage: 'idea',
    stageProgress: 0.55,
    lastTouched: '2h ago',
    risk: 'Moderate',
    summary: 'LLM-assisted review of vendor contracts to flag non-standard clauses, routing exceptions to counsel.',
    nextAction: 'Complete data feasibility check',
    pendingCommittee: null,
    mine: true,
  },
  {
    id: 'clause-classifier',
    name: 'Clause Risk Classifier',
    owner: 'You (Priya Shah)',
    org: 'Legal Operations',
    stage: 'poc',
    stageProgress: 0.3,
    lastTouched: '1d ago',
    risk: 'Low',
    summary: 'Classifies individual contract clauses by risk level to prioritise counsel review time.',
    nextAction: 'Architecture Review Board submission',
    pendingCommittee: 'arch',
    mine: true,
  },
  {
    id: 'vendor-onboarding',
    name: 'Vendor Onboarding Assistant',
    owner: 'You (Priya Shah)',
    org: 'Legal Operations',
    stage: 'idea',
    stageProgress: 0.15,
    lastTouched: '4d ago',
    risk: 'Low',
    summary: 'Guides vendors through the onboarding checklist and answers common compliance questions.',
    nextAction: 'Complete value hypothesis',
    pendingCommittee: null,
    mine: true,
  },
  {
    id: 'claims-triage',
    name: 'Claims Triage Classifier',
    owner: 'K. Tanaka',
    org: 'Claims',
    stage: 'poc',
    stageProgress: 0.4,
    lastTouched: '1d ago',
    risk: 'High',
    summary: 'Classifies inbound claims into fast-track vs. manual-review queues using historical resolution data.',
    nextAction: 'Awaiting Architecture Review',
    pendingCommittee: 'arch',
    mine: false,
  },
  {
    id: 'policy-qna',
    name: 'Policy Q&A Assistant',
    owner: 'L. Martins',
    org: 'HR',
    stage: 'mvp',
    stageProgress: 0.7,
    lastTouched: '3d ago',
    risk: 'Low',
    summary: 'Internal assistant that answers HR policy questions grounded in the employee handbook.',
    nextAction: 'Model Risk sign-off',
    pendingCommittee: 'risk',
    mine: false,
  },
  {
    id: 'fraud-signals',
    name: 'Merchant Fraud Signals',
    owner: 'E. Volkov',
    org: 'Risk',
    stage: 'scale',
    stageProgress: 0.3,
    lastTouched: '1w ago',
    risk: 'High',
    summary: 'Scaling the existing fraud-signal model to SMB merchants with new segment-specific thresholds.',
    nextAction: 'Launch readiness review',
    pendingCommittee: 'risk',
    mine: false,
  },
];

const SIMILAR_PROJECTS = [
  {
    id: 'sim-1',
    name: 'Legal Clause Extractor',
    owner: 'N. Okonkwo, Legal Tech',
    stage: 'mvp',
    overlap: 0.82,
    summary: 'Extracts and classifies clauses from executed contracts for post-signature analysis.',
    overlaps: ['Contract corpus', 'Clause taxonomy', 'Legal SME panel'],
    suggestion: 'Reuse their clause taxonomy and SME review panel — saves ~6 weeks.',
  },
  {
    id: 'sim-2',
    name: 'Procurement Redline Assistant',
    owner: 'T. Huang, Procurement',
    stage: 'poc',
    overlap: 0.64,
    summary: 'Suggests redlines on incoming vendor paper against playbook templates.',
    overlaps: ['Vendor paper intake', 'Playbook rules'],
    suggestion: 'Align on a shared clause-rules service rather than duplicating rule authoring.',
  },
  {
    id: 'sim-3',
    name: 'Vendor Risk Screening',
    owner: 'S. Olsson, Third-Party Risk',
    stage: 'scale',
    overlap: 0.41,
    summary: 'Screens new vendors against risk registries before contract execution.',
    overlaps: ['Vendor master data'],
    suggestion: 'Consume their vendor master feed; avoid building your own lookup.',
  },
];

const ARTIFACTS = [
  { id: 'pb-003', section: 'Big Idea · §3', title: 'Value hypothesis canvas', slide: 14, summary: 'A one-page canvas capturing problem, target user, value, and success metric. Required before intake.' },
  { id: 'pb-007', section: 'Big Idea · §7', title: 'Data & model feasibility check', slide: 22, summary: 'Lightweight check covering data availability, sensitivity classification, and whether the problem is ML-shaped.' },
  { id: 'pb-012', section: 'Big Idea · §12', title: 'Initial risk tiering rubric', slide: 31, summary: 'Four-question rubric to assign Low / Moderate / High / Restricted risk tier. Drives which committees review.' },
  { id: 'pb-018', section: 'Big Idea · §18', title: 'Intake submission checklist', slide: 44, summary: 'Final checklist before pushing to the AI Intake platform. Missing items will bounce the submission.' },
  { id: 'pb-024', section: 'POC · §3', title: 'Technical design review template', slide: 58, summary: 'Architecture, data flow, latency budget, and fallback strategy — one-pager reviewed by Arch Board.' },
  { id: 'pb-041', section: 'Governance · §2', title: 'Committee routing matrix', slide: 91, summary: 'Which committees are required at which gate, based on risk tier and data sensitivity.' },
];

const INTAKE_FIELDS = [
  { id: 'f1', label: 'Project name',         type: 'text',  required: true,  prefill: 'Contract Review Copilot' },
  { id: 'f2', label: 'Sponsoring org',       type: 'text',  required: true,  prefill: 'Legal Operations' },
  { id: 'f3', label: 'Problem statement',    type: 'long',  required: true,  prefill: 'Vendor contract reviews take ~40 min each; reviewers miss non-standard clauses in ~8% of cases. An LLM-assisted reviewer flags deviations from playbook clauses and routes exceptions to counsel.' },
  { id: 'f4', label: 'Target user',          type: 'text',  required: true,  prefill: 'Contract managers in Legal Operations (~120 users)' },
  { id: 'f5', label: 'Primary value metric', type: 'text',  required: true,  prefill: 'Avg. review time per contract (target: −45%)' },
  { id: 'f6', label: 'Data sensitivity',     type: 'select', required: true, prefill: 'Confidential', options: ['Public','Internal','Confidential','Restricted'] },
  { id: 'f7', label: 'Risk tier (self-assessed)', type: 'select', required: true, prefill: 'Moderate', options: ['Low','Moderate','High','Restricted'] },
  { id: 'f8', label: 'Expected model type', type: 'select', required: false, prefill: 'Retrieval-augmented LLM', options: ['Classical ML','Deep learning','Retrieval-augmented LLM','Agentic LLM','Other'] },
  { id: 'f9', label: 'Human-in-the-loop?',  type: 'select', required: true, prefill: 'Yes — reviewer confirms flags', options: ['No','Yes — reviewer confirms flags','Yes — reviewer edits outputs'] },
];

Object.assign(window, {
  STAGES, STAGE_STEPS, COMMITTEES, STAGE_COMMITTEES,
  PROJECTS, SIMILAR_PROJECTS, ARTIFACTS, INTAKE_FIELDS,
});
