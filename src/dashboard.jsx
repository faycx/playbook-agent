// Personalized Home dashboard — returning user (Priya, contributor)

const Dashboard = ({ setScreen, setProjectId, myProjects = [], userName = 'Priya' }) => {
  const hour = new Date().getHours();
  const greet = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  const firstName = userName.split(' ')[0];

  // Most-active project = last touched
  const primary = myProjects[0] || PROJECTS[0];
  const steps = STAGE_STEPS[primary.stage] || [];

  return (
    <div style={{maxWidth: 960, margin:'0 auto', padding:'32px 32px 80px'}}>

      {/* Greeting */}
      <div style={{marginBottom: 24}}>
        <div style={{fontSize: 11, color:'var(--ink-3)', textTransform:'uppercase', letterSpacing:'0.08em', fontWeight:500, marginBottom: 6}}>
          {new Date().toLocaleDateString('en-US', { weekday:'long', month:'long', day:'numeric' })}
        </div>
        <h1 className="serif" style={{fontSize: 40, margin:'0 0 8px', fontWeight: 400, letterSpacing:'-0.015em'}}>
          {greet}, {firstName}.
        </h1>
        <div style={{color:'var(--ink-2)', fontSize: 15, maxWidth: 560, lineHeight:1.55}}>
          You have <strong style={{color:'var(--ink)'}}>{myProjects.length} project{myProjects.length !== 1 ? 's' : ''} in flight</strong>. Your next governance meeting is <strong style={{color:'var(--ink)'}}>Thursday</strong>.
        </div>
      </div>

      {/* 3 quick-action tiles — toned down, not aggressive */}
      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:10, marginBottom:20}}>
        {[
          { icon:<I.spark size={18}/>, title:'Submit a new idea', sub:'Start in IMP', onClick:()=>setScreen('idea'), primary:true },
          { icon:<I.book size={18}/>,  title:'Browse playbook',   sub:'127 slides · 5 sections', onClick:()=>setScreen('playbook') },
          { icon:<I.gov size={18}/>,   title:'Governance & advisory', sub:'Who reviews what, when', onClick:()=>setScreen('governance') },
        ].map((c,i) => (
          <button key={i} onClick={c.onClick} style={{
            display:'flex', alignItems:'center', gap:12, padding:'14px 16px',
            background: c.primary ? '#fff1ec' : 'var(--surface)',
            border: `1px solid ${c.primary ? '#ffd0bc' : 'var(--border)'}`,
            borderRadius:10, textAlign:'left', cursor:'pointer',
            transition:'border-color 120ms, background 120ms',
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = c.primary ? 'var(--accent)' : 'var(--border-2)'; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = c.primary ? '#ffd0bc' : 'var(--border)'; }}
          >
            <div style={{
              width:34, height:34, borderRadius:8, flexShrink:0,
              background: c.primary ? 'var(--accent-soft)' : 'var(--surface-2)',
              color: c.primary ? 'var(--accent)' : 'var(--ink-3)',
              display:'flex', alignItems:'center', justifyContent:'center',
            }}>{c.icon}</div>
            <div>
              <div style={{fontSize:13, fontWeight:600, color:'var(--ink)', marginBottom:2}}>{c.title}</div>
              <div style={{fontSize:11.5, color:'var(--ink-3)'}}>{c.sub}</div>
            </div>
          </button>
        ))}
      </div>

      {/* My projects — multi-project strip */}
      {myProjects.length > 1 && (
        <div style={{marginBottom: 20}}>
          <div style={{fontSize:12.5, fontWeight:600, marginBottom:10, display:'flex', alignItems:'center', gap:8}}>
            Your projects
            <Badge tone="neutral" size="sm">{myProjects.length}</Badge>
            <div style={{flex:1}}/>
            <button onClick={() => setScreen('idea')} style={{fontSize:12, color:'var(--accent-ink)', fontWeight:500, display:'flex', alignItems:'center', gap:4}}>
              + Submit new idea
            </button>
          </div>
          <div style={{display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:10}}>
            {myProjects.map(p => {
              const stage = STAGES.find(s => s.key === p.stage);
              const statusColor = p.pendingCommittee ? 'var(--status-attention)' : p.stageProgress > 0.7 ? 'var(--status-done)' : 'var(--accent)';
              return (
                <button key={p.id} onClick={() => { setProjectId(p.id); setScreen('workspace'); }} style={{
                  padding:'14px 16px', background:'var(--surface)', border:'1px solid var(--border)',
                  borderRadius:10, textAlign:'left', cursor:'pointer', transition:'border-color 120ms',
                  borderLeft:`3px solid ${statusColor}`,
                }}
                onMouseEnter={e => e.currentTarget.style.borderColor=statusColor}
                onMouseLeave={e => { e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.borderLeftColor=statusColor; }}
                >
                  <div style={{fontSize:13.5, fontWeight:600, marginBottom:4, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap'}}>{p.name}</div>
                  <div style={{display:'flex', alignItems:'center', gap:6, marginBottom:8}}>
                    <Badge tone="neutral" size="sm">{stage.num} · {stage.short}</Badge>
                    <StageRisk tier={p.risk}/>
                  </div>
                  <Progress value={p.stageProgress} tone="accent"/>
                  <div style={{fontSize:11, color:'var(--ink-3)', marginTop:6, display:'flex', alignItems:'center', justifyContent:'space-between'}}>
                    <span>{p.nextAction}</span>
                    <span>{p.lastTouched}</span>
                  </div>
                  {p.pendingCommittee && (
                    <div style={{marginTop:8, display:'flex', alignItems:'center', gap:4, fontSize:11.5, color:'var(--status-attention)', fontWeight:500}}>
                      <StatusDot status="attention" label="Committee pending" size="sm"/>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* === ACTIVE PROJECT JOURNEY === */}
      <Card padding={0} style={{marginBottom: 20, overflow:'hidden'}}>
        <div style={{padding:'12px 18px', borderBottom:'1px solid var(--border)', display:'flex', alignItems:'center', gap:8, background:'var(--surface-2)'}}>
          <div style={{fontSize:13, fontWeight:600}}>{primary.name}</div>
          <Badge tone="accent" size="sm">Active</Badge>
          <div style={{flex:1}}/>
          <Button size="sm" variant="secondary" iconRight={<I.arrow size={12}/>} onClick={() => { setProjectId(primary.id); setScreen('workspace'); }}>
            Open workspace
          </Button>
        </div>

        {/* 4-stage strip */}
        <div style={{display:'flex', borderBottom:'1px solid var(--border)'}}>
          {STAGES.map((s, i) => {
            const activeIdx = STAGES.findIndex(x => x.key === primary.stage);
            const state = i < activeIdx ? 'done' : i === activeIdx ? 'active' : 'todo';
            const stepCount = STAGE_STEPS[s.key]?.length || 0;
            return (
              <div key={s.key} style={{
                flex:1, padding:'10px 14px',
                background: state === 'active' ? '#fff8f5' : 'var(--surface)',
                borderRight: i < STAGES.length-1 ? '1px solid var(--border)' : 'none',
                borderBottom: state === 'active' ? '2px solid var(--accent)' : '2px solid transparent',
              }}>
                <div style={{display:'flex', alignItems:'center', gap:7, marginBottom:5}}>
                  <div style={{
                    width:18, height:18, borderRadius:999, flexShrink:0,
                    background: state === 'done' ? 'var(--status-done)' : state === 'active' ? 'var(--accent)' : 'var(--surface-3)',
                    color: state === 'todo' ? 'var(--ink-4)' : 'white',
                    display:'flex', alignItems:'center', justifyContent:'center', fontSize:9, fontWeight:600,
                  }}>
                    {state === 'done' ? <I.check size={9} stroke={2.5}/> : s.num}
                  </div>
                  <div style={{fontSize:12, fontWeight:600, color: state === 'todo' ? 'var(--ink-3)' : 'var(--ink)'}}>{s.name}</div>
                  {state === 'active' && <Badge tone="accent" size="sm">Now</Badge>}
                </div>
                <div style={{fontSize:11, color:'var(--ink-4)', paddingLeft:25}}>
                  {state === 'active' ? `${Math.round(primary.stageProgress*stepCount)} of ${stepCount} steps` : state === 'done' ? '✓ Gate passed' : 'Locked'}
                </div>
                {state === 'active' && <div style={{paddingLeft:25, marginTop:6}}><Progress value={primary.stageProgress} tone="accent"/></div>}
              </div>
            );
          })}
        </div>

        {/* Step checklist */}
        <div style={{padding:'12px 18px'}}>
          <div style={{fontSize:11, color:'var(--ink-3)', textTransform:'uppercase', letterSpacing:'0.07em', fontWeight:600, marginBottom:8}}>
            {STAGES.find(s=>s.key===primary.stage)?.name} · Steps
          </div>
          <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'2px 24px', marginBottom:12}}>
            {steps.map(step => (
              <div key={step.id} style={{display:'flex', alignItems:'center', gap:8, padding:'5px 0', borderBottom:'1px solid var(--border)'}}>
                <div style={{
                  width:16, height:16, borderRadius:999, flexShrink:0,
                  background: step.status === 'todo' ? 'var(--surface-3)' : step.status === 'done' ? 'var(--status-done)' : 'var(--accent)',
                  color:'white', display:'flex', alignItems:'center', justifyContent:'center',
                }}>
                  {step.status === 'done' && <I.check size={8} stroke={2.5}/>}
                  {step.status === 'doing' && <div style={{width:4, height:4, borderRadius:999, background:'white'}}/>}
                </div>
                <div style={{flex:1, fontSize:12.5, color: step.status === 'todo' ? 'var(--ink-3)' : 'var(--ink)', fontWeight: step.status === 'doing' ? 500 : 400}}>
                  {step.name}
                </div>
                {step.status === 'doing' && <Badge tone="accent" size="sm">Active</Badge>}
                {step.status === 'done'  && <StatusDot status="done" label="" size="sm"/>}
              </div>
            ))}
          </div>
          <div style={{display:'flex', gap:8}}>
            <Button variant="primary" iconRight={<I.arrow size={12}/>} onClick={() => { setProjectId(primary.id); setScreen('workspace'); }}>
              Continue
            </Button>
            <Button variant="ghost" icon={<I.sparkle size={12}/>}>Ask Atlas</Button>
          </div>
        </div>
      </Card>

      {/* Atlas nudge + attention */}
      <div style={{display:'grid', gridTemplateColumns:'1.2fr 1fr', gap:16, marginBottom:20}}>
        <Card padding={14} style={{borderLeft:'2px solid var(--accent)', background:'#fff8f5'}}>
          <div style={{display:'flex', gap:10, alignItems:'flex-start'}}>
            <div style={{width:28, height:28, borderRadius:7, background:'var(--accent)', color:'white', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0}}>
              <I.sparkle size={13}/>
            </div>
            <div style={{flex:1}}>
              <div style={{fontSize:11, color:'var(--accent-ink)', fontWeight:600, marginBottom:3, letterSpacing:'0.04em'}}>ATLAS</div>
              <div style={{fontSize:13.5, color:'var(--ink)', lineHeight:1.5, marginBottom:8}}>
                Your data sensitivity is likely <strong>Confidential</strong> — Privacy & Data Council needs to review before POC. I'll pre-fill their submission form.
              </div>
              <div style={{display:'flex', gap:6, flexWrap:'wrap', alignItems:'center'}}>
                <Button size="sm" variant="primary">Continue now</Button>
                <CitationChip size="sm" artifact={ARTIFACTS[1]} onClick={() => {}}/>
              </div>
            </div>
          </div>
        </Card>
        <div style={{display:'flex', flexDirection:'column', gap:6}}>
          <div style={{fontSize:12, fontWeight:600, color:'var(--ink)', marginBottom:2}}>Needs attention</div>
          {[
            { title:'Portfolio Committee vote', meta:'Due Thu · 2 overlapping projects', status:'attention', onClick:()=>setScreen('portfolio') },
            { title:'Intake form — 3 fields missing', meta:'Atlas can draft them', status:'hold', onClick:()=>setScreen('form') },
            { title:'Ethics Board office hours', meta:'Book before Apr 30', status:'todo' },
          ].map((item,i) => (
            <Card key={i} interactive onClick={item.onClick} padding={9} style={{display:'flex', alignItems:'center', gap:9}}>
              <div style={{flex:1, minWidth:0}}>
                <div style={{fontSize:12.5, fontWeight:500, marginBottom:1}}>{item.title}</div>
                <div style={{fontSize:11, color:'var(--ink-3)'}}>{item.meta}</div>
              </div>
              <StatusDot status={item.status} label="" size="sm"/>
            </Card>
          ))}
        </div>
      </div>

      {/* Playbook refs */}
      <div style={{fontSize:12.5, fontWeight:600, marginBottom:8}}>Playbook references for your current step</div>
      <div style={{display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:10}}>
        {ARTIFACTS.slice(0,3).map(a => (
          <Card key={a.id} interactive padding={12} onClick={() => setScreen('playbook')}>
            <div style={{marginBottom:5}}><CitationChip artifact={a} size="sm" onClick={() => {}}/></div>
            <div style={{fontSize:13, fontWeight:500, marginBottom:3}}>{a.title}</div>
            <div style={{fontSize:11.5, color:'var(--ink-3)', lineHeight:1.4}}>{a.summary}</div>
          </Card>
        ))}
      </div>
    </div>
  );
};

const StageGateJourney = ({ currentStage, progress, onStep, compact }) => {
  const idx = STAGES.findIndex(s => s.key === currentStage);
  return (
    <div style={{display:'flex', alignItems:'stretch', gap: 0}}>
      {STAGES.map((s, i) => {
        const state = i < idx ? 'done' : i === idx ? 'active' : 'todo';
        return (
          <React.Fragment key={s.key}>
            <button onClick={onStep} style={{
              flex:1, display:'flex', flexDirection:'column', alignItems:'flex-start',
              padding: compact ? '8px 12px' : '12px 14px',
              background: state === 'active' ? '#fff8f5' : 'transparent',
              border: state === 'active' ? '1px solid #ffd5c2' : '1px solid transparent',
              borderRadius: 8, textAlign:'left', gap: 6,
            }}>
              <div style={{display:'flex', alignItems:'center', gap: 8, width:'100%'}}>
                <div style={{
                  width: 20, height: 20, borderRadius: 999,
                  background: state === 'done' ? 'var(--status-done)' : state === 'active' ? 'var(--accent)' : 'var(--surface-3)',
                  color: state === 'todo' ? 'var(--ink-4)' : 'white',
                  display:'flex', alignItems:'center', justifyContent:'center',
                  fontSize: 10, fontWeight: 600,
                }}>
                  {state === 'done' ? <I.check size={10} stroke={2.5}/> : s.num}
                </div>
                <div style={{fontSize: 12.5, fontWeight: 500, color: state === 'todo' ? 'var(--ink-3)' : 'var(--ink)'}}>{s.name}</div>
              </div>
              {state === 'active' && (
                <div style={{width:'100%', paddingLeft: 28}}>
                  <Progress value={progress} tone="accent"/>
                  <div style={{fontSize: 11, color:'var(--ink-3)', marginTop: 4}}>{Math.round(progress*100)}% · 3 of 5 steps</div>
                </div>
              )}
              {state === 'done' && <div style={{fontSize: 11, color:'var(--status-done)', paddingLeft: 28}}>Gate passed</div>}
              {state === 'todo' && <div style={{fontSize: 11, color:'var(--ink-4)', paddingLeft: 28}}>Locked</div>}
            </button>
            {i < STAGES.length - 1 && (
              <div style={{display:'flex', alignItems:'center', padding:'0 2px', color:'var(--ink-4)'}}>
                <svg width="10" height="12" viewBox="0 0 10 12" fill="none"><path d="M2 2l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

Object.assign(window, { Dashboard, StageGateJourney });
