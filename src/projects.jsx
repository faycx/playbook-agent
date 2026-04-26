// Portfolio view — all AI projects across the enterprise, with overlap detection.

const Projects = ({ setScreen, setProjectId }) => {
  const [stageFilter, setStageFilter] = React.useState('all');

  // Synthesize a wider project set for the portfolio view
  const EXTRA_PROJECTS = [
    { id:'legal-clause',     name:'Legal Clause Extractor',      owner:'N. Okonkwo',    org:'Legal Tech',     stage:'mvp',   risk:'Moderate', lastTouched:'1d ago',  overlap: ['contract-copilot', 0.82] },
    { id:'proc-redline',     name:'Procurement Redline Asst',    owner:'T. Huang',      org:'Procurement',    stage:'poc',   risk:'Low',      lastTouched:'4d ago',  overlap: ['contract-copilot', 0.64] },
    { id:'vendor-risk',      name:'Vendor Risk Screening',       owner:'S. Olsson',     org:'Third-Party',    stage:'scale', risk:'Moderate', lastTouched:'1w ago' },
    { id:'kb-search',        name:'Internal KB Search',          owner:'R. Mehta',      org:'IT',             stage:'scale', risk:'Low',      lastTouched:'2w ago' },
    { id:'ticket-triage',    name:'Support Ticket Triage',       owner:'A. Fischer',    org:'Support',        stage:'mvp',   risk:'Moderate', lastTouched:'2d ago' },
    { id:'mktg-copy',        name:'Marketing Copy Generator',    owner:'H. Lindström',  org:'Marketing',      stage:'poc',   risk:'Low',      lastTouched:'3d ago' },
    { id:'kyc-docs',         name:'KYC Document Classifier',     owner:'Y. Chen',       org:'Compliance',     stage:'idea',  risk:'High',     lastTouched:'2h ago' },
    { id:'code-review',      name:'Code Review Assistant',       owner:'B. Johansson',  org:'Engineering',    stage:'poc',   risk:'Moderate', lastTouched:'5d ago' },
    { id:'onb-assistant',    name:'Employee Onboarding Bot',     owner:'F. Dupont',     org:'HR',             stage:'idea',  risk:'Low',      lastTouched:'3d ago' },
  ];

  const all = [
    ...PROJECTS.map(p => ({ ...p, mine: p.owner.includes('You') })),
    ...EXTRA_PROJECTS.map(p => ({ ...p, summary: '', stageProgress: 0, nextAction: '' })),
  ];
  const filtered = stageFilter === 'all' ? all : all.filter(p => p.stage === stageFilter);

  const stageCounts = Object.fromEntries(STAGES.map(s => [s.key, all.filter(p => p.stage === s.key).length]));

  return (
    <div style={{maxWidth: 1200, margin:'0 auto', padding:'28px 32px 60px'}}>
      <div style={{display:'flex', alignItems:'flex-end', marginBottom: 24, gap: 16}}>
        <div style={{flex:1}}>
          <div style={{fontSize: 12, color:'var(--ink-3)', textTransform:'uppercase', letterSpacing:'0.08em', fontWeight:500, marginBottom: 6}}>Portfolio</div>
          <h1 className="serif" style={{margin:'0 0 8px', fontSize: 32, fontWeight: 400, letterSpacing:'-0.01em'}}>
            All AI projects <span style={{color:'var(--ink-4)'}}>· {all.length}</span>
          </h1>
          <div style={{color:'var(--ink-2)', fontSize: 14, maxWidth: 640}}>
            Everything in the intake platform. Atlas flags overlap so the Portfolio Committee can push for collaboration instead of duplication.
          </div>
        </div>
        <Button variant="primary" icon={<I.plus size={13}/>} onClick={() => setScreen('idea')}>New idea</Button>
      </div>

      {/* Stage funnel */}
      <div style={{display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap: 10, marginBottom: 24}}>
        {STAGES.map(s => (
          <button key={s.key} onClick={() => setStageFilter(s.key)} style={{
            padding: 16, background: stageFilter === s.key ? 'var(--surface)' : 'var(--surface-2)',
            border: `1px solid ${stageFilter === s.key ? 'var(--ink-4)' : 'var(--border)'}`,
            borderRadius: 12, textAlign:'left',
          }}>
            <div style={{display:'flex', alignItems:'center', gap: 6, marginBottom: 6, color:'var(--ink-3)', fontSize: 11, fontFamily:'JetBrains Mono, monospace'}}>
              {s.num} {s.short.toUpperCase()}
            </div>
            <div className="serif" style={{fontSize: 28, fontWeight: 400, lineHeight: 1}}>{stageCounts[s.key]}</div>
            <div style={{fontSize: 12, color:'var(--ink-3)', marginTop: 4}}>{s.name}</div>
          </button>
        ))}
      </div>

      {/* Overlap banner */}
      <Card padding={16} style={{marginBottom: 20, background:'var(--warn-soft)', border:'1px solid color-mix(in oklch, var(--warn) 30%, transparent)'}}>
        <div style={{display:'flex', alignItems:'flex-start', gap: 12}}>
          <div style={{width: 28, height: 28, borderRadius: 7, background:'var(--warn)', color:'white', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0}}>
            <I.branch size={14}/>
          </div>
          <div style={{flex:1}}>
            <div style={{fontSize: 13, fontWeight: 600, color:'oklch(38% 0.12 65)', marginBottom: 4}}>Atlas noticed 3 projects with overlapping scope</div>
            <div style={{fontSize: 12.5, color:'oklch(40% 0.1 65)', lineHeight: 1.55}}>
              Contract Review Copilot, Legal Clause Extractor, and Procurement Redline Assistant share 60%+ of their data corpus and SME network. The Portfolio Committee can convene a joint working group.
            </div>
          </div>
          <Button size="sm" variant="secondary">Propose working group</Button>
        </div>
      </Card>

      {/* Filter bar */}
      <div style={{display:'flex', gap: 8, alignItems:'center', marginBottom: 12}}>
        <button onClick={() => setStageFilter('all')} style={pillStyle(stageFilter === 'all')}>All stages</button>
        {STAGES.map(s => (
          <button key={s.key} onClick={() => setStageFilter(s.key)} style={pillStyle(stageFilter === s.key)}>{s.name}</button>
        ))}
        <div style={{flex:1}}/>
        <button style={{display:'flex', alignItems:'center', gap: 6, fontSize: 12.5, color:'var(--ink-3)', padding:'6px 10px'}}>
          <I.filter size={13}/> Filter · Sort
        </button>
      </div>

      {/* Table */}
      <Card padding={0}>
        <div style={{display:'grid', gridTemplateColumns:'minmax(0, 1.6fr) 140px 120px 100px 110px 80px', padding:'10px 16px', borderBottom:'1px solid var(--border)', fontSize: 11, color:'var(--ink-3)', textTransform:'uppercase', letterSpacing:'0.06em', fontWeight: 500}}>
          <div>Project</div><div>Owner · Org</div><div>Stage</div><div>Risk</div><div>Activity</div><div>Overlap</div>
        </div>
        {filtered.map(p => {
          const stage = STAGES.find(s => s.key === p.stage);
          return (
            <div key={p.id} onClick={() => { if (p.id === 'contract-copilot') { setProjectId(p.id); setScreen('workspace'); } }} style={{
              display:'grid', gridTemplateColumns:'minmax(0, 1.6fr) 140px 120px 100px 110px 80px', gap: 12,
              padding:'12px 16px', borderBottom:'1px solid var(--border)', alignItems:'center',
              cursor:'pointer', transition:'background 120ms ease',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--surface-2)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--surface)'; }}
            >
              <div style={{display:'flex', alignItems:'center', gap: 10, minWidth:0}}>
                <Dot color={p.pendingCommittee ? 'var(--warn)' : p.stage === 'scale' ? 'var(--ok)' : 'var(--accent)'} size={6}/>
                <div style={{minWidth:0}}>
                  <div style={{fontSize: 13.5, fontWeight: 500, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap'}}>
                    {p.name} {p.mine && <Badge size="sm" tone="neutral">You</Badge>}
                  </div>
                </div>
              </div>
              <div style={{fontSize: 12, color:'var(--ink-2)', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap'}}>
                {p.owner} <span style={{color:'var(--ink-4)'}}>· {p.org}</span>
              </div>
              <div><Badge size="sm" tone="neutral">{stage.num} · {stage.short}</Badge></div>
              <div><StageRisk tier={p.risk}/></div>
              <div style={{fontSize: 12, color:'var(--ink-3)'}}>{p.lastTouched}</div>
              <div>
                {p.overlap ? (
                  <span style={{fontSize:12, fontFamily:'JetBrains Mono, monospace', color:'var(--warn)'}}>{Math.round(p.overlap[1]*100)}%</span>
                ) : (
                  <span style={{fontSize:12, color:'var(--ink-4)'}}>—</span>
                )}
              </div>
            </div>
          );
        })}
      </Card>
    </div>
  );
};

const pillStyle = (active) => ({
  padding:'6px 12px', fontSize: 12.5, fontWeight: 500, borderRadius: 999,
  background: active ? 'var(--ink)' : 'var(--surface-2)',
  color: active ? 'var(--surface)' : 'var(--ink-2)',
  border: `1px solid ${active ? 'var(--ink)' : 'var(--border)'}`,
});

window.Projects = Projects;
