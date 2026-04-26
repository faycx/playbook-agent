// Admin home dashboard — programme-wide view for D. Almeida (AI Programme Admin)
// NOT Priya's personal projects. Shows recent submissions, stage funnel, committee queue, alerts.

const AdminDashboard = ({ setScreen, setProjectId, userName = 'D. Almeida' }) => {
  const hour = new Date().getHours();
  const greet = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  const firstName = userName.split(' ')[0];

  const recentSubmissions = [
    { id:'kyc-docs',      name:'KYC Document Classifier',      owner:'Y. Chen',       org:'Compliance',  stage:'idea',  risk:'High',    submitted:'2h ago',  status:'attention' },
    { id:'onb-assistant', name:'Employee Onboarding Bot',      owner:'F. Dupont',     org:'HR',          stage:'idea',  risk:'Low',     submitted:'1d ago',  status:'done' },
    { id:'mktg-copy',     name:'Marketing Copy Generator',     owner:'H. Lindström',  org:'Marketing',   stage:'poc',   risk:'Low',     submitted:'2d ago',  status:'hold' },
    { id:'code-review',   name:'Code Review Assistant',        owner:'B. Johansson',  org:'Engineering', stage:'poc',   risk:'Moderate',submitted:'3d ago',  status:'done' },
    { id:'ticket-triage', name:'Support Ticket Triage',        owner:'A. Fischer',    org:'Support',     stage:'mvp',   risk:'Moderate',submitted:'5d ago',  status:'attention' },
  ];

  const committeeQueue = [
    { committee:'AI Portfolio Committee',    count:3, urgent:2, lead:'D. Almeida', key:'port' },
    { committee:'AI Ethics Board',           count:2, urgent:1, lead:'M. Okafor',  key:'ethics' },
    { committee:'Architecture Review Board', count:4, urgent:0, lead:'J. Park',    key:'arch' },
    { committee:'Privacy & Data Council',    count:1, urgent:1, lead:'R. Haddad',  key:'privacy' },
  ];

  const overlaps = [
    { a:'Contract Review Copilot', b:'Legal Clause Extractor', pct:82, action:'Introduce teams' },
    { a:'Claims Triage Classifier', b:'Ticket Triage',         pct:61, action:'Review scope' },
  ];

  return (
    <div style={{maxWidth: 1100, margin:'0 auto', padding:'28px 32px 80px'}}>
      {/* Greeting */}
      <div style={{marginBottom: 24}}>
        <div style={{fontSize: 11, color:'var(--ink-3)', textTransform:'uppercase', letterSpacing:'0.08em', fontWeight:500, marginBottom: 6}}>
          {new Date().toLocaleDateString('en-US', { weekday:'long', month:'long', day:'numeric' })}
        </div>
        <h1 className="serif" style={{fontSize: 38, margin:'0 0 8px', fontWeight:400, letterSpacing:'-0.015em'}}>
          {greet}, {firstName}.
        </h1>
        <div style={{color:'var(--ink-2)', fontSize: 15, lineHeight:1.5}}>
          <strong style={{color:'var(--ink)'}}>5 new submissions</strong> this week · <strong style={{color:'var(--status-attention)'}}>3 need your review</strong> · <strong style={{color:'var(--status-hold)'}}>2 overlaps flagged</strong>
        </div>
      </div>

      {/* Top KPIs */}
      <div style={{display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:1, background:'var(--border)', border:'1px solid var(--border)', borderRadius:12, overflow:'hidden', marginBottom:28}}>
        {[
          { label:'Projects in flight', value:'13', delta:'+3 this month', color:'var(--accent)' },
          { label:'Awaiting committee',  value:'10', delta:'4 overdue',     color:'var(--status-attention)' },
          { label:'Overlaps detected',   value:'3',  delta:'↑ from 1',     color:'var(--status-hold)' },
          { label:'Gate pass rate',      value:'87%',delta:'+5% vs last Q', color:'var(--status-done)' },
        ].map((k,i) => (
          <div key={i} style={{padding:'20px 22px', background:'var(--surface)'}}>
            <div style={{fontSize:11, color:'var(--ink-3)', textTransform:'uppercase', letterSpacing:'0.08em', fontWeight:500, marginBottom:6}}>{k.label}</div>
            <div className="serif" style={{fontSize:42, fontWeight:400, lineHeight:1, letterSpacing:'-0.02em', marginBottom:4}}>{k.value}</div>
            <div style={{fontSize:12, color:k.color, fontWeight:500}}>{k.delta}</div>
          </div>
        ))}
      </div>

      <div style={{display:'grid', gridTemplateColumns:'1.4fr 1fr', gap:24, marginBottom:24}}>
        {/* Recent submissions */}
        <div>
          <div style={{display:'flex', alignItems:'center', marginBottom:12}}>
            <div style={{fontSize:13, fontWeight:600}}>Recent submissions</div>
            <div style={{flex:1}}/>
            <button onClick={() => setScreen('projects')} style={{fontSize:12, color:'var(--ink-3)'}}>View all 13 →</button>
          </div>
          <Card padding={0}>
            {recentSubmissions.map((p, i, arr) => {
              const stage = STAGES.find(s => s.key === p.stage);
              return (
                <div key={p.id} onClick={() => { setProjectId(p.id); setScreen('workspace'); }} style={{
                  display:'flex', alignItems:'center', gap:12, padding:'11px 14px',
                  borderBottom: i < arr.length-1 ? '1px solid var(--border)' : 'none',
                  cursor:'pointer',
                }}
                onMouseEnter={e => e.currentTarget.style.background='var(--surface-2)'}
                onMouseLeave={e => e.currentTarget.style.background=''}
                >
                  <StatusDot status={p.status} label="" size="sm"/>
                  <div style={{flex:1, minWidth:0}}>
                    <div style={{fontSize:13, fontWeight:500, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap'}}>{p.name}</div>
                    <div style={{fontSize:11.5, color:'var(--ink-3)'}}>{p.owner} · {p.org}</div>
                  </div>
                  <div style={{display:'flex', gap:6, alignItems:'center', flexShrink:0}}>
                    <Badge tone="neutral" size="sm">{stage?.short}</Badge>
                    <StageRisk tier={p.risk}/>
                    <span style={{fontSize:11, color:'var(--ink-4)', fontFamily:'JetBrains Mono,monospace', width:52, textAlign:'right'}}>{p.submitted}</span>
                  </div>
                </div>
              );
            })}
          </Card>
        </div>

        {/* Right col */}
        <div style={{display:'flex', flexDirection:'column', gap:20}}>
          {/* Committee queue */}
          <div>
            <div style={{display:'flex', alignItems:'center', marginBottom:12}}>
              <div style={{fontSize:13, fontWeight:600}}>Committee queue</div>
              <div style={{flex:1}}/>
              <button onClick={() => setScreen('governance')} style={{fontSize:12, color:'var(--ink-3)'}}>Details →</button>
            </div>
            <Card padding={0}>
              {committeeQueue.map((c, i, arr) => (
                <div key={c.key} style={{display:'flex', alignItems:'center', gap:10, padding:'10px 14px', borderBottom: i < arr.length-1 ? '1px solid var(--border)' : 'none'}}>
                  <div style={{
                    width:28, height:28, borderRadius:6, background:'var(--surface-2)',
                    color:'var(--ink-2)', fontSize:10, fontWeight:700,
                    display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0,
                  }}>{c.committee.split(' ').map(w=>w[0]).join('').slice(0,2)}</div>
                  <div style={{flex:1, minWidth:0}}>
                    <div style={{fontSize:12.5, fontWeight:500, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap'}}>{c.committee}</div>
                    <div style={{fontSize:11, color:'var(--ink-3)'}}>{c.count} pending{c.urgent > 0 ? ` · ${c.urgent} urgent` : ''}</div>
                  </div>
                  {c.urgent > 0
                    ? <StatusDot status="attention" label="" size="sm"/>
                    : <StatusDot status="done" label="" size="sm"/>
                  }
                </div>
              ))}
            </Card>
          </div>

          {/* Overlap alerts */}
          <div>
            <div style={{fontSize:13, fontWeight:600, marginBottom:12, display:'flex', alignItems:'center', gap:8}}>
              Overlap alerts <Badge tone="warn" size="sm">{overlaps.length}</Badge>
            </div>
            <Card padding={0}>
              {overlaps.map((o, i, arr) => (
                <div key={i} style={{padding:'11px 14px', borderBottom: i < arr.length-1 ? '1px solid var(--border)' : 'none'}}>
                  <div style={{display:'flex', alignItems:'center', gap:8, marginBottom:6}}>
                    <span style={{fontFamily:'JetBrains Mono,monospace', fontSize:13, fontWeight:600, color:'var(--status-hold)'}}>{o.pct}%</span>
                    <div style={{flex:1, height:4, background:'var(--surface-3)', borderRadius:999, overflow:'hidden'}}>
                      <div style={{height:'100%', width:`${o.pct}%`, background: o.pct > 75 ? 'var(--status-attention)' : 'var(--status-hold)'}}/>
                    </div>
                    <span style={{fontSize:11, color:'var(--ink-4)'}}>overlap</span>
                  </div>
                  <div style={{fontSize:12, color:'var(--ink-2)', marginBottom:6, lineHeight:1.4}}>
                    <strong>{o.a}</strong> ↔ <strong>{o.b}</strong>
                  </div>
                  <Button size="sm" variant="secondary">{o.action}</Button>
                </div>
              ))}
            </Card>
          </div>
        </div>
      </div>

      {/* Stage funnel quick view */}
      <div>
        <div style={{fontSize:13, fontWeight:600, marginBottom:12, display:'flex', alignItems:'center'}}>
          Stage funnel
          <div style={{flex:1}}/>
          <button onClick={() => setScreen('portfolio')} style={{fontSize:12, color:'var(--ink-3)'}}>Platform view →</button>
        </div>
        <Card padding={0}>
          <div style={{display:'flex'}}>
            {[
              { stage:'Big Idea', count:6, color:'var(--accent)' },
              { stage:'POC',      count:4, color:'var(--blue-ink)' },
              { stage:'MVP',      count:2, color:'var(--pink-ink)' },
              { stage:'Launch',   count:1, color:'var(--status-done)' },
            ].map((s, i, arr) => (
              <div key={s.stage} style={{flex:1, padding:'16px 20px', borderRight: i < arr.length-1 ? '1px solid var(--border)' : 'none', borderTop:`3px solid ${s.color}`}}>
                <div className="serif" style={{fontSize:32, fontWeight:400, lineHeight:1, marginBottom:4}}>{s.count}</div>
                <div style={{fontSize:12, color:'var(--ink-3)'}}>{s.stage}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

window.AdminDashboard = AdminDashboard;
