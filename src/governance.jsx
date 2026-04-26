// Governance & Advisory screen
// Split: Governing Bodies (7) vs AI Advisory Groups (3)
// Per-stage matrix, meeting tracking, post-meeting update prompts

const GOV_BODIES  = COMMITTEES.filter(c => c.type === 'governance');
const ADV_GROUPS  = COMMITTEES.filter(c => c.type === 'advisory');

const Governance = ({ setScreen }) => {
  const [selectedStage, setSelectedStage] = React.useState('idea');
  const [tab, setTab] = React.useState('bodies'); // 'bodies' | 'advisory'
  const requiredKeys = STAGE_COMMITTEES[selectedStage] || [];
  const requiredBodies = GOV_BODIES.filter(c => requiredKeys.includes(c.key));
  const requiredAdvisory = ADV_GROUPS.filter(c => requiredKeys.includes(c.key));

  // Simulated meeting log for the active project
  const MEETINGS = [
    { key:'ai-adv',  date:'Mon Apr 21', status:'done',      note:'Confirmed technical approach. Proceed with data feasibility.' },
    { key:'port',    date:'Thu Apr 24', status:'attention', note:'Portfolio Committee: 2 similar projects flagged. Collaboration review required.' },
    { key:'ethics',  date:'Pending',    status:'hold',      note:'Office hours slot not yet booked. Book before Apr 30.' },
  ];

  return (
    <div style={{maxWidth: 1060, margin:'0 auto', padding:'28px 32px 80px'}}>
      {/* Header */}
      <div style={{marginBottom: 24}}>
        <div style={{fontSize: 11, color:'var(--ink-3)', textTransform:'uppercase', letterSpacing:'0.08em', fontWeight:500, marginBottom: 6}}>Governance & Advisory</div>
        <h1 className="serif" style={{margin:'0 0 8px', fontSize: 32, fontWeight: 400, letterSpacing:'-0.01em'}}>
          Who reviews your project, and when
        </h1>
        <div style={{color:'var(--ink-2)', fontSize: 14, maxWidth: 680, lineHeight:1.55}}>
          The playbook requires sign-off from <strong style={{color:'var(--ink)'}}>Governing Bodies</strong> and guidance from <strong style={{color:'var(--ink)'}}>AI Advisory Groups</strong> — different groups at each stage gate. Atlas tells you exactly who, and when.
        </div>
      </div>

      {/* Stage selector */}
      <div style={{display:'flex', gap: 6, marginBottom: 20, padding: 4, background:'var(--surface-2)', border:'1px solid var(--border)', borderRadius: 10, width:'fit-content'}}>
        {STAGES.map(s => (
          <button key={s.key} onClick={() => setSelectedStage(s.key)} style={{
            padding: '7px 16px', fontSize: 13, fontWeight: 500, borderRadius: 7,
            background: selectedStage === s.key ? 'var(--surface)' : 'transparent',
            color: selectedStage === s.key ? 'var(--ink)' : 'var(--ink-3)',
            boxShadow: selectedStage === s.key ? '0 1px 2px rgba(0,0,0,0.06)' : 'none',
            borderBottom: selectedStage === s.key ? '2px solid var(--accent)' : '2px solid transparent',
          }}>
            <span style={{fontFamily:'JetBrains Mono, monospace', fontSize: 11, color:'var(--ink-4)', marginRight: 6}}>{s.num}</span>
            {s.name}
          </button>
        ))}
      </div>

      <div style={{display:'grid', gridTemplateColumns:'1.5fr 1fr', gap: 24}}>
        <div>
          {/* Tab: bodies vs advisory */}
          <div style={{display:'flex', gap: 0, marginBottom: 16, borderBottom:'1px solid var(--border)'}}>
            {[
              { key:'bodies',   label:`Governing Bodies`, count: requiredBodies.length },
              { key:'advisory', label:`Advisory Groups`,  count: requiredAdvisory.length },
            ].map(t => (
              <button key={t.key} onClick={() => setTab(t.key)} style={{
                padding:'8px 16px', fontSize: 13, fontWeight: 500, borderBottom:`2px solid ${tab === t.key ? 'var(--accent)' : 'transparent'}`,
                color: tab === t.key ? 'var(--ink)' : 'var(--ink-3)', marginBottom: -1,
              }}>
                {t.label}
                <span style={{marginLeft: 6, fontFamily:'JetBrains Mono, monospace', fontSize: 11, color: tab === t.key ? 'var(--accent-ink)' : 'var(--ink-4)'}}>{t.count}</span>
              </button>
            ))}
          </div>

          {/* Committee cards */}
          {(tab === 'bodies' ? requiredBodies : requiredAdvisory).length === 0 ? (
            <Card padding={20} style={{color:'var(--ink-3)', fontSize: 13}}>No {tab === 'bodies' ? 'governing bodies' : 'advisory groups'} required at this stage.</Card>
          ) : (
            <div style={{display:'flex', flexDirection:'column', gap: 10}}>
              {(tab === 'bodies' ? requiredBodies : requiredAdvisory).map(c => {
                const meeting = MEETINGS.find(m => m.key === c.key);
                return <CommitteeDetailCard key={c.key} committee={c} meeting={meeting}/>;
              })}
            </div>
          )}

          {/* Full matrix legend */}
          <div style={{marginTop: 28}}>
            <SectionHeader title="Full stage matrix" subtitle="All required engagements across all 4 stages"/>
            <Card padding={0}>
              <div style={{display:'grid', gridTemplateColumns:'1fr repeat(4, 56px)', padding:'8px 14px', borderBottom:'1px solid var(--border)', fontSize: 10.5, color:'var(--ink-4)', fontWeight:500, textTransform:'uppercase', letterSpacing:'0.06em', gap: 8}}>
                <div>Body / Group</div>
                {STAGES.map(s => <div key={s.key} style={{textAlign:'center'}}>{s.short}</div>)}
              </div>
              {COMMITTEES.map((c, i, arr) => {
                const isSectionBreak = i > 0 && c.type !== arr[i-1].type;
                return (
                  <React.Fragment key={c.key}>
                    {isSectionBreak && (
                      <div style={{padding:'8px 14px 4px', fontSize:10, color:'var(--ink-4)', textTransform:'uppercase', letterSpacing:'0.08em', fontWeight:600, borderTop:'1px solid var(--border)', background:'var(--surface-2)'}}>
                        Advisory Groups
                      </div>
                    )}
                    {i === 0 && (
                      <div style={{padding:'8px 14px 4px', fontSize:10, color:'var(--ink-4)', textTransform:'uppercase', letterSpacing:'0.08em', fontWeight:600, background:'var(--surface-2)'}}>
                        Governing Bodies
                      </div>
                    )}
                    <div style={{display:'grid', gridTemplateColumns:'1fr repeat(4, 56px)', padding:'9px 14px', borderBottom: i < arr.length-1 ? '1px solid var(--border)' : 'none', alignItems:'center', gap: 8}}>
                      <div style={{fontSize: 12.5, fontWeight: 500}}>{c.name}</div>
                      {STAGES.map(s => {
                        const req = (STAGE_COMMITTEES[s.key] || []).includes(c.key);
                        return (
                          <div key={s.key} style={{display:'flex', justifyContent:'center'}}>
                            {req ? (
                              <div style={{width: 18, height: 18, borderRadius: 4, background: s.key === selectedStage ? 'var(--accent)' : 'var(--ink)', display:'flex', alignItems:'center', justifyContent:'center'}}>
                                <I.check size={10} stroke={2.5} style={{color:'white'}}/>
                              </div>
                            ) : (
                              <div style={{width: 18, height: 18, borderRadius: 4, background:'var(--surface-3)'}}/>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </React.Fragment>
                );
              })}
            </Card>
          </div>
        </div>

        {/* Right column */}
        <div>
          {/* Meeting log */}
          <SectionHeader title="Governance meetings · Contract Review Copilot"/>
          <Card padding={0} style={{marginBottom: 20}}>
            {MEETINGS.map((m, i, arr) => {
              const committee = COMMITTEES.find(c => c.key === m.key);
              return (
                <div key={m.key} style={{padding:'12px 14px', borderBottom: i < arr.length-1 ? '1px solid var(--border)' : 'none'}}>
                  <div style={{display:'flex', alignItems:'center', gap: 10, marginBottom: 6}}>
                    <StatusDot status={m.status} size="sm"/>
                    <div style={{fontSize: 12.5, fontWeight: 600, flex:1}}>{committee?.name}</div>
                    <span className="mono" style={{fontSize: 11, color:'var(--ink-3)'}}>{m.date}</span>
                  </div>
                  <div style={{fontSize: 12, color:'var(--ink-3)', lineHeight:1.5, paddingLeft: 14}}>{m.note}</div>
                  {m.status === 'done' && (
                    <div style={{paddingLeft:14, marginTop: 6}}>
                      <button style={{fontSize:11.5, color:'var(--accent-ink)', fontWeight:500, display:'flex', alignItems:'center', gap:4}}>
                        <I.sparkle size={11}/> Update Atlas with outcome →
                      </button>
                    </div>
                  )}
                  {m.status === 'hold' && (
                    <div style={{paddingLeft:14, marginTop: 6}}>
                      <Button size="sm" variant="secondary" icon={<I.send size={12}/>}>Book office hours</Button>
                    </div>
                  )}
                </div>
              );
            })}
            <div style={{padding:'10px 14px', background:'var(--surface-2)', borderTop:'1px solid var(--border)', borderRadius:'0 0 12px 12px'}}>
              <button style={{fontSize:12.5, color:'var(--ink-3)', display:'flex', alignItems:'center', gap:6, fontWeight:500}}>
                <I.plus size={13}/> Log a governance meeting
              </button>
            </div>
          </Card>

          {/* Atlas routing card */}
          <Card padding={16} style={{marginBottom: 20, borderLeft:'2px solid var(--accent)', background:'var(--accent-soft)'}}>
            <div style={{display:'flex', gap: 12, alignItems:'flex-start'}}>
              <div style={{width:28, height:28, borderRadius:7, background:'var(--accent)', color:'white', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0}}><I.sparkle size={14}/></div>
              <div>
                <div style={{fontSize:12, color:'var(--accent-ink)', fontWeight:600, marginBottom:4}}>ATLAS · ROUTING LOGIC</div>
                <div style={{fontSize:13, color:'var(--ink-2)', lineHeight:1.55}}>
                  At <strong style={{color:'var(--ink)'}}>{STAGES.find(s=>s.key===selectedStage)?.name}</strong>, your project requires <strong style={{color:'var(--ink)'}}>{requiredBodies.length} governing body</strong> and <strong style={{color:'var(--ink)'}}>{requiredAdvisory.length} advisory group</strong> engagements. Based on your <Badge tone="warn" size="sm">Moderate risk</Badge> tier and <Badge tone="blue" size="sm">Confidential data</Badge>.
                </div>
                <div style={{marginTop:10}}>
                  <Button size="sm" variant="primary">See my full governance plan</Button>
                </div>
              </div>
            </div>
          </Card>

          {/* Upcoming calendar */}
          <SectionHeader title="Upcoming across all projects"/>
          <Card padding={0}>
            {[
              { date:'Tue · Apr 29', label:'Portfolio Committee', action:'Intake review', status:'attention' },
              { date:'Thu · May 1',  label:'Architecture Review Board', action:'POC design review', status:'hold' },
              { date:'Mon · May 5',  label:'AI Center of Excellence', action:'Office hours', status:'todo' },
              { date:'Fri · May 9',  label:'AI Ethics Board', action:'Ethics pre-screen', status:'todo' },
            ].map((ev, i, arr) => (
              <div key={i} style={{display:'flex', gap:12, padding:'11px 14px', borderBottom: i < arr.length-1 ? '1px solid var(--border)' : 'none', alignItems:'center'}}>
                <div style={{width:72, flexShrink:0, fontSize:11, color:'var(--ink-4)', fontFamily:'JetBrains Mono, monospace'}}>{ev.date}</div>
                <div style={{flex:1, minWidth:0}}>
                  <div style={{fontSize:12.5, fontWeight:500, marginBottom:1}}>{ev.action}</div>
                  <div style={{fontSize:11, color:'var(--ink-3)', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap'}}>{ev.label}</div>
                </div>
                <StatusDot status={ev.status} label="" size="sm"/>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </div>
  );
};

const SectionHeader = ({ title, subtitle, count, action }) => (
  <div style={{marginBottom: 10}}>
    <div style={{display:'flex', alignItems:'baseline', gap:8}}>
      <div style={{fontSize: 12.5, fontWeight: 600, color:'var(--ink)'}}>{title}</div>
      {count != null && <div style={{fontSize: 11.5, color:'var(--ink-4)', fontFamily:'JetBrains Mono, monospace'}}>{count}</div>}
      <div style={{flex:1}}/>
      {action && <button onClick={action.onClick} style={{fontSize: 11.5, color:'var(--ink-3)'}}>{action.label} →</button>}
    </div>
    {subtitle && <div style={{fontSize:11.5, color:'var(--ink-3)', marginTop:2}}>{subtitle}</div>}
  </div>
);

const CommitteeDetailCard = ({ committee, meeting }) => (
  <Card padding={16}>
    <div style={{display:'flex', alignItems:'flex-start', gap: 12}}>
      <div style={{
        width: 36, height: 36, borderRadius: 8,
        background: committee.type === 'advisory' ? 'var(--blue-soft)' : 'var(--accent-soft)',
        color: committee.type === 'advisory' ? 'var(--blue-ink)' : 'var(--accent-ink)',
        fontSize: 12, fontWeight: 700, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0,
      }}>{committee.name.split(' ').map(w => w[0]).join('').slice(0,2)}</div>
      <div style={{flex:1}}>
        <div style={{display:'flex', alignItems:'center', gap: 8, marginBottom: 3, flexWrap:'wrap'}}>
          <div style={{fontSize: 14, fontWeight: 600}}>{committee.name}</div>
          <Badge tone={committee.type === 'advisory' ? 'blue' : 'accent'} size="sm">
            {committee.type === 'advisory' ? 'Advisory' : 'Governing Body'}
          </Badge>
          {meeting && <StatusBadge status={meeting.status}/>}
        </div>
        <div style={{fontSize: 12, color:'var(--ink-3)', marginBottom: 10}}>
          {committee.cadence} · ~{committee.turnaround} · Lead: <strong style={{color:'var(--ink-2)'}}>{committee.lead}</strong>
        </div>
        {meeting && (
          <div style={{fontSize:12, color:'var(--ink-2)', background:'var(--surface-2)', padding:'8px 10px', borderRadius:6, marginBottom:10, lineHeight:1.5}}>
            {meeting.note}
          </div>
        )}
        <div style={{display:'flex', gap: 8, flexWrap:'wrap'}}>
          <Button size="sm" variant="secondary" icon={<I.send size={12}/>}>Request slot</Button>
          <Button size="sm" variant="ghost" icon={<I.file size={12}/>}>Submission checklist</Button>
          {meeting?.status === 'done' && <Button size="sm" variant="ghost" icon={<I.sparkle size={12}/>}>Update Atlas</Button>}
        </div>
      </div>
    </div>
  </Card>
);

// SectionHeader now in primitives.jsx — remove local def to avoid collision
Object.assign(window, { Governance });
