// Playbook browser — the full 127-slide enterprise AI playbook, navigable
// with a table of contents and slide viewer. This is the source-of-truth
// surface everything else in the app cites back to.

const PLAYBOOK_SECTIONS = [
  {
    stage: 'idea', name: 'Big Idea', num: '01', startSlide: 1, endSlide: 48,
    subsections: [
      { id:'i-intro',   num:'§1',  title:'Introduction to the AI Playbook',    slide:1,  tags:['Overview'] },
      { id:'i-who',     num:'§2',  title:'Who this playbook is for',           slide:6,  tags:['Overview'] },
      { id:'i-value',   num:'§3',  title:'Value hypothesis canvas',            slide:14, tags:['Template','Required'] },
      { id:'i-prob',    num:'§4',  title:'Problem framing workshop',           slide:17, tags:['Workshop'] },
      { id:'i-users',   num:'§5',  title:'Target user & jobs-to-be-done',      slide:19, tags:['Template'] },
      { id:'i-market',  num:'§6',  title:'Market & precedent scan',            slide:20, tags:[] },
      { id:'i-feas',    num:'§7',  title:'Data & model feasibility check',     slide:22, tags:['Template','Required'] },
      { id:'i-data',    num:'§8',  title:'Data inventory worksheet',           slide:25, tags:['Form'] },
      { id:'i-shape',   num:'§9',  title:'Is it ML-shaped? decision tree',     slide:28, tags:['Decision'] },
      { id:'i-bench',   num:'§10', title:'Baseline heuristic benchmarking',    slide:29, tags:[] },
      { id:'i-risk',    num:'§11', title:'AI risk framework overview',         slide:30, tags:['Overview'] },
      { id:'i-tier',    num:'§12', title:'Initial risk tiering rubric',        slide:31, tags:['Template','Required'] },
      { id:'i-sens',    num:'§13', title:'Data sensitivity classification',    slide:34, tags:['Decision'] },
      { id:'i-bias',    num:'§14', title:'Bias & fairness pre-screen',         slide:36, tags:['Checklist'] },
      { id:'i-port',    num:'§15', title:'Portfolio overlap analysis',         slide:39, tags:[] },
      { id:'i-collab',  num:'§16', title:'When to collaborate vs. build new',  slide:41, tags:['Decision'] },
      { id:'i-sponsor', num:'§17', title:'Executive sponsor alignment',        slide:43, tags:[] },
      { id:'i-intake',  num:'§18', title:'Intake submission checklist',        slide:44, tags:['Form','Required'] },
      { id:'i-gate',    num:'§19', title:'Big Idea gate exit criteria',        slide:47, tags:['Gate'] },
    ],
  },
  {
    stage: 'poc', name: 'Proof of Concept', num: '02', startSlide: 49, endSlide: 78,
    subsections: [
      { id:'p-kickoff', num:'§1',  title:'POC kickoff & charter',              slide:49, tags:['Template'] },
      { id:'p-team',    num:'§2',  title:'Core team & RACI',                   slide:52, tags:['Template'] },
      { id:'p-tdr',     num:'§3',  title:'Technical design review template',   slide:58, tags:['Template','Required'] },
      { id:'p-arch',    num:'§4',  title:'Architecture patterns for GenAI',    slide:61, tags:['Reference'] },
      { id:'p-data',    num:'§5',  title:'Data access request process',        slide:64, tags:['Form','Required'] },
      { id:'p-eval',    num:'§6',  title:'Evaluation harness design',          slide:67, tags:['Template'] },
      { id:'p-metric',  num:'§7',  title:'Offline evaluation metrics',         slide:69, tags:[] },
      { id:'p-human',   num:'§8',  title:'Human evaluation protocols',         slide:71, tags:['Template'] },
      { id:'p-redteam', num:'§9',  title:'Red-teaming & adversarial testing',  slide:73, tags:['Checklist'] },
      { id:'p-gate',    num:'§10', title:'POC gate review template',           slide:76, tags:['Gate','Required'] },
    ],
  },
  {
    stage: 'mvp', name: 'Minimum Viable Product', num: '03', startSlide: 79, endSlide: 104,
    subsections: [
      { id:'m-prod',    num:'§1',  title:'Productionization readiness',        slide:79, tags:['Checklist'] },
      { id:'m-mlops',   num:'§2',  title:'MLOps baseline requirements',        slide:82, tags:['Reference'] },
      { id:'m-risk',    num:'§3',  title:'Model risk assessment (MRA)',        slide:86, tags:['Form','Required'] },
      { id:'m-pilot',   num:'§4',  title:'Pilot scope & user selection',       slide:91, tags:['Template'] },
      { id:'m-consent', num:'§5',  title:'User consent & disclosure',          slide:94, tags:['Template','Required'] },
      { id:'m-rollback',num:'§6',  title:'Rollback & safety-net plan',         slide:97, tags:['Template'] },
      { id:'m-gate',    num:'§7',  title:'MVP gate review template',           slide:102,tags:['Gate','Required'] },
    ],
  },
  {
    stage: 'scale', name: 'Scale', num: '04', startSlide: 105, endSlide: 119,
    subsections: [
      { id:'s-ready',   num:'§1',  title:'Scale readiness review',             slide:105,tags:['Gate','Required'] },
      { id:'s-rollout', num:'§2',  title:'Rollout & change management',        slide:108,tags:['Template'] },
      { id:'s-monitor', num:'§3',  title:'Ongoing monitoring & drift',         slide:112,tags:['Reference'] },
      { id:'s-incident',num:'§4',  title:'Incident response playbook',         slide:115,tags:['Template'] },
      { id:'s-retire',  num:'§5',  title:'Model retirement process',           slide:118,tags:[] },
    ],
  },
  {
    stage: 'templates', name: 'Templates', num: '05', startSlide: 120, endSlide: 127,
    subsections: [
      { id:'t-value',   num:'§1',  title:'Value hypothesis canvas',           slide:120, tags:['Template','Required'] },
      { id:'t-feas',    num:'§2',  title:'Data & model feasibility worksheet', slide:121, tags:['Template','Required'] },
      { id:'t-risk',    num:'§3',  title:'Risk tiering self-assessment',       slide:122, tags:['Template','Required'] },
      { id:'t-tdr',     num:'§4',  title:'Technical design review (one-pager)',slide:123, tags:['Template','Required'] },
      { id:'t-intake',  num:'§5',  title:'Intake submission form',             slide:124, tags:['Form','Required'] },
      { id:'t-mra',     num:'§6',  title:'Model risk assessment (MRA)',        slide:125, tags:['Form','Required'] },
      { id:'t-consent', num:'§7',  title:'User consent & disclosure template', slide:126, tags:['Template'] },
      { id:'t-matrix',  num:'§8',  title:'Committee routing matrix',           slide:127, tags:['Reference'] },
    ],
  },
];

const Playbook = ({ setScreen }) => {
  const [active, setActive] = React.useState(PLAYBOOK_SECTIONS[0].subsections[6]); // feasibility check
  const [query, setQuery] = React.useState('');
  const [expanded, setExpanded] = React.useState(() => new Set(['idea']));

  const toggle = (s) => {
    const n = new Set(expanded);
    n.has(s) ? n.delete(s) : n.add(s);
    setExpanded(n);
  };

  const filtered = query.trim()
    ? PLAYBOOK_SECTIONS.map(sec => ({
        ...sec,
        subsections: sec.subsections.filter(s => s.title.toLowerCase().includes(query.toLowerCase())),
      })).filter(sec => sec.subsections.length > 0)
    : PLAYBOOK_SECTIONS;

  const activeSection = PLAYBOOK_SECTIONS.find(s => s.subsections.some(x => x.id === active.id));

  // Slide navigation
  const allSubs = PLAYBOOK_SECTIONS.flatMap(s => s.subsections);
  const curIdx = allSubs.findIndex(s => s.id === active.id);
  const prev = allSubs[curIdx - 1];
  const next = allSubs[curIdx + 1];

  return (
    <div style={{display:'flex', height:'100%', overflow:'hidden'}}>
      {/* Left: TOC */}
      <div style={{
        width: 320, flexShrink:0, borderRight:'1px solid var(--border)',
        background:'var(--surface-2)', display:'flex', flexDirection:'column',
      }}>
        <div style={{padding:'20px 20px 12px', borderBottom:'1px solid var(--border)'}}>
          <div style={{display:'flex', alignItems:'flex-start', justifyContent:'space-between', marginBottom:8}}>
            <div>
              <div style={{fontSize: 11, color:'var(--ink-3)', textTransform:'uppercase', letterSpacing:'0.08em', fontWeight:500, marginBottom: 4}}>
                Enterprise AI Playbook
              </div>
              <div style={{fontSize: 16, fontWeight: 600, marginBottom: 2}}>Version 3.2</div>
              <div style={{fontSize: 11.5, color:'var(--ink-3)'}}>127 slides · Updated Mar 2026</div>
            </div>
            <a href="#" download onClick={e => e.preventDefault()} title="Download playbook PDF" style={{
              display:'inline-flex', alignItems:'center', gap:6,
              padding:'6px 10px', fontSize:12, fontWeight:500,
              background:'var(--surface)', border:'1px solid var(--border)',
              borderRadius:6, color:'var(--ink-2)', textDecoration:'none',
              transition:'border-color 120ms',
            }}
            onMouseEnter={e => e.currentTarget.style.borderColor='var(--accent)'}
            onMouseLeave={e => e.currentTarget.style.borderColor='var(--border)'}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>
              Download PDF
            </a>
          </div>

          <div style={{marginTop: 14, display:'flex', alignItems:'center', gap: 8, padding:'7px 10px', background:'var(--surface)', border:'1px solid var(--border)', borderRadius: 8}}>
            <I.search size={13}/>
            <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Find a section…"
              style={{flex:1, border:'none', outline:'none', background:'transparent', fontSize: 13}}/>
          </div>
        </div>

        <div style={{flex:1, overflow:'auto', padding:'6px 8px 20px'}}>
          {filtered.map(sec => (
            <div key={sec.stage} style={{marginTop: 4}}>
              <button onClick={() => toggle(sec.stage)} style={{
                display:'flex', alignItems:'center', gap: 8, width:'100%', padding:'8px 10px',
                borderRadius: 7, textAlign:'left',
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = 'var(--surface)'}
              onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}>
                <span style={{
                  fontSize: 10, fontFamily:'JetBrains Mono, monospace', color:'var(--ink-3)', fontWeight: 500,
                  width: 18,
                }}>{sec.num}</span>
                <span style={{flex:1, fontSize: 13, fontWeight: 600}}>{sec.name}</span>
                <span style={{fontSize: 10.5, color:'var(--ink-4)', fontFamily:'JetBrains Mono, monospace'}}>
                  {sec.stage !== 'gov' ? `pg.${sec.startSlide}–${sec.endSlide}` : `pg.${sec.startSlide}+`}
                </span>
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" style={{color:'var(--ink-4)', transform: expanded.has(sec.stage) ? 'rotate(90deg)' : 'none', transition:'transform 150ms ease'}}><path d="M9 6l6 6-6 6"/></svg>
              </button>
              {expanded.has(sec.stage) && (
                <div style={{paddingLeft: 6, marginTop: 2, marginBottom: 6}}>
                  {sec.subsections.map(sub => {
                    const isActive = sub.id === active.id;
                    return (
                      <button key={sub.id} onClick={() => setActive(sub)} style={{
                        display:'flex', alignItems:'flex-start', gap: 8, width:'100%', padding:'6px 10px 6px 24px',
                        borderRadius: 6, textAlign:'left',
                        background: isActive ? 'var(--surface)' : 'transparent',
                        borderLeft: isActive ? '2px solid var(--accent)' : '2px solid transparent',
                        marginLeft: 6,
                      }}
                      onMouseEnter={(e) => { if(!isActive) e.currentTarget.style.background = 'var(--surface)'; }}
                      onMouseLeave={(e) => { if(!isActive) e.currentTarget.style.background = 'transparent'; }}>
                        <span style={{fontSize: 10, fontFamily:'JetBrains Mono, monospace', color:'var(--ink-4)', width: 24, paddingTop: 2, flexShrink:0}}>
                          {sub.num}
                        </span>
                        <span style={{flex:1, fontSize: 12.5, color: isActive ? 'var(--ink)' : 'var(--ink-2)', fontWeight: isActive ? 500 : 400, lineHeight: 1.4}}>
                          {sub.title}
                        </span>
                        {sub.tags.includes('Required') && (
                          <span style={{
                            width: 5, height: 5, borderRadius: 999, background:'var(--warn)',
                            marginTop: 6, flexShrink:0,
                          }} title="Required artifact"/>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>

        <div style={{padding:'10px 14px', borderTop:'1px solid var(--border)', fontSize: 11, color:'var(--ink-3)', display:'flex', alignItems:'center', gap: 6}}>
          <span style={{width: 5, height: 5, borderRadius: 999, background:'var(--warn)'}}/>
          Required at gate
        </div>
      </div>

      {/* Right: Slide viewer */}
      <div style={{flex:1, overflow:'auto', background:'var(--bg)'}}>
        <div style={{maxWidth: 820, margin:'0 auto', padding:'24px 32px 60px'}}>
          {/* Breadcrumb + nav */}
          <div style={{display:'flex', alignItems:'center', gap: 8, marginBottom: 16}}>
            <div style={{fontSize: 12, color:'var(--ink-3)'}}>
              <span style={{fontFamily:'JetBrains Mono, monospace'}}>{activeSection.num}</span> · {activeSection.name} <span style={{color:'var(--ink-4)'}}>/</span> <span style={{color:'var(--ink-2)'}}>{active.num} {active.title}</span>
            </div>
            <div style={{flex:1}}/>
            <button onClick={() => prev && setActive(prev)} disabled={!prev} style={navBtnStyle(!prev)}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M15 6l-6 6 6 6"/></svg>
              Prev
            </button>
            <div style={{fontSize: 11.5, color:'var(--ink-3)', fontFamily:'JetBrains Mono, monospace', padding:'0 6px'}}>pg. {active.slide} / 127</div>
            <button onClick={() => next && setActive(next)} disabled={!next} style={navBtnStyle(!next)}>
              Next
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M9 6l6 6-6 6"/></svg>
            </button>
          </div>

          {/* Slide canvas */}
          <PlaybookSlide section={activeSection} sub={active}/>

          {/* Metadata row */}
          <div style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap: 10, marginTop: 16}}>
            <MetaTile label="Tags" value={active.tags.length ? active.tags.join(' · ') : '—'}/>
            <MetaTile label="Applies at" value={activeSection.name}/>
            <MetaTile label="Owner" value="AI Center of Excellence"/>
          </div>

          {/* Ask Atlas about this section */}
          <Card padding={16} style={{marginTop: 20, background:'var(--surface-2)', borderLeft:'2px solid var(--accent)'}}>
            <div style={{display:'flex', gap: 12, alignItems:'flex-start'}}>
              <div style={{width:28, height:28, borderRadius:7, background:'var(--ink)', color:'var(--surface)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0}}>
                <I.sparkle size={14}/>
              </div>
              <div style={{flex:1}}>
                <div style={{fontSize: 12, color:'var(--ink-3)', fontWeight: 500, marginBottom: 4}}>ATLAS</div>
                <div style={{fontSize: 13.5, color:'var(--ink)', lineHeight: 1.55, marginBottom: 10}}>
                  I can apply this section to your active project <strong>Contract Review Copilot</strong> — want me to walk you through it inline?
                </div>
                <div style={{display:'flex', gap: 8, flexWrap:'wrap'}}>
                  <Button size="sm" variant="primary" icon={<I.sparkle size={12}/>} onClick={() => setScreen('workspace')}>Apply to my project</Button>
                  <Button size="sm" variant="secondary" icon={<I.file size={12}/>}>Download template</Button>
                  <Button size="sm" variant="ghost">Copy §-link</Button>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

const navBtnStyle = (disabled) => ({
  display:'inline-flex', alignItems:'center', gap: 4,
  padding:'5px 9px', fontSize: 12, color: disabled ? 'var(--ink-4)' : 'var(--ink-2)',
  background:'var(--surface)', border:'1px solid var(--border)', borderRadius: 6,
  cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.5 : 1,
});

const MetaTile = ({ label, value }) => (
  <div style={{padding:'10px 12px', background:'var(--surface)', border:'1px solid var(--border)', borderRadius: 8}}>
    <div style={{fontSize: 10, color:'var(--ink-3)', textTransform:'uppercase', letterSpacing:'0.06em', fontWeight:500, marginBottom: 4}}>{label}</div>
    <div style={{fontSize: 12.5, color:'var(--ink-2)'}}>{value}</div>
  </div>
);

// The faux slide — styled to feel like a real consulting-deck page
const PlaybookSlide = ({ section, sub }) => {
  // Pick a layout per section
  const isTemplate = sub.tags.includes('Template') || sub.tags.includes('Form');
  const isDecision = sub.tags.includes('Decision');
  const isGate     = sub.tags.includes('Gate');

  return (
    <div style={{
      aspectRatio:'16/10', background:'white', border:'1px solid var(--border-2)',
      borderRadius: 10, padding: '32px 36px', position:'relative',
      display:'flex', flexDirection:'column', gap: 16,
      boxShadow:'0 1px 0 var(--border), 0 12px 40px -20px oklch(20% 0.01 80 / 0.1)',
    }}>
      {/* deck chrome */}
      <div style={{position:'absolute', top: 14, left: 36, fontSize: 9, color:'var(--ink-4)', fontFamily:'JetBrains Mono, monospace', letterSpacing:'0.08em'}}>
        ENTERPRISE AI PLAYBOOK · V3.2
      </div>
      <div style={{position:'absolute', top: 14, right: 36, fontSize: 9, color:'var(--ink-4)', fontFamily:'JetBrains Mono, monospace'}}>
        {sub.slide} / 127
      </div>

      <div style={{marginTop: 14}}>
        <div style={{fontSize: 10.5, fontFamily:'JetBrains Mono, monospace', color:'var(--accent-ink)', fontWeight:500, letterSpacing:'0.1em', marginBottom: 6}}>
          {section.num} · {section.name.toUpperCase()} · {sub.num}
        </div>
        <div style={{fontSize: 24, fontWeight: 600, letterSpacing:'-0.015em', lineHeight: 1.15, color:'var(--ink)'}}>
          {sub.title}
        </div>
      </div>

      <div style={{height: 2, width: 40, background:'var(--accent)'}}/>

      {/* Body — different layouts */}
      {isTemplate ? (
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap: 10, marginTop: 4}}>
          {['Problem','Target user','Value metric','Success criteria','Data needs','Risk tier'].map(x => (
            <div key={x} style={{
              padding: '10px 12px', background: 'oklch(97% 0.01 255)',
              border:'1px solid oklch(92% 0.02 255)', borderRadius: 5,
              minHeight: 54, display:'flex', alignItems:'flex-start',
            }}>
              <div>
                <div style={{fontSize: 10, color:'var(--ink-3)', textTransform:'uppercase', letterSpacing:'0.06em', fontWeight:500, marginBottom: 4}}>{x}</div>
                <div style={{height: 8, width: '70%', background:'oklch(90% 0.015 255)', borderRadius: 2}}/>
                <div style={{height: 8, width: '55%', background:'oklch(90% 0.015 255)', borderRadius: 2, marginTop: 4}}/>
              </div>
            </div>
          ))}
        </div>
      ) : isDecision ? (
        <div style={{display:'flex', flexDirection:'column', gap: 10, marginTop: 4}}>
          {['Is there enough labeled data?','Is the pattern learnable?','Can heuristics cover it?','Is accuracy quantifiable?'].map((q, i) => (
            <div key={i} style={{display:'flex', alignItems:'center', gap: 12}}>
              <div style={{width: 20, height: 20, borderRadius: 999, background:'var(--surface-3)', color:'var(--ink-3)', fontSize: 10.5, fontFamily:'JetBrains Mono, monospace', fontWeight: 600, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0}}>{i+1}</div>
              <div style={{fontSize: 13, color:'var(--ink-2)', flex:1}}>{q}</div>
              <div style={{display:'flex', gap: 6}}>
                <span style={{fontSize: 10, padding:'3px 8px', background:'var(--ok-soft)', color:'oklch(38% 0.11 150)', borderRadius: 3, fontWeight:500}}>Yes</span>
                <span style={{fontSize: 10, padding:'3px 8px', background:'var(--surface-3)', color:'var(--ink-3)', borderRadius: 3}}>No</span>
              </div>
            </div>
          ))}
        </div>
      ) : isGate ? (
        <div style={{display:'flex', flexDirection:'column', gap: 8, marginTop: 4}}>
          {['Artifact: Value hypothesis canvas completed','Artifact: Feasibility check signed off','Risk tier assigned and reviewed','Portfolio Committee intake pass','Executive sponsor identified'].map((x, i) => (
            <div key={i} style={{display:'flex', alignItems:'center', gap: 10, padding:'8px 12px', background:'oklch(98% 0.01 150)', border:'1px solid oklch(93% 0.03 150)', borderRadius: 4}}>
              <div style={{width: 14, height: 14, borderRadius: 3, border:'1.5px solid oklch(58% 0.11 150)'}}/>
              <div style={{fontSize: 12.5, color:'var(--ink-2)'}}>{x}</div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{display:'flex', flexDirection:'column', gap: 8, marginTop: 4}}>
          {[100, 92, 88, 70, 78, 60].map((w, i) => (
            <div key={i} style={{display:'flex', gap: 10, alignItems:'flex-start'}}>
              <div style={{width: 4, height: 4, borderRadius: 999, background:'var(--ink-3)', marginTop: 8, flexShrink:0}}/>
              <div style={{height: 8, width: `${w}%`, background:'oklch(93% 0.006 80)', borderRadius: 2}}/>
            </div>
          ))}
        </div>
      )}

      <div style={{marginTop: 'auto', display:'flex', alignItems:'center', gap: 8, paddingTop: 8, borderTop:'1px solid oklch(94% 0.005 80)'}}>
        <div style={{fontSize: 10, color:'var(--ink-4)', fontFamily:'JetBrains Mono, monospace'}}>§{section.num.replace('0','')}.{sub.num.replace('§','')}</div>
        <div style={{flex:1}}/>
        {sub.tags.map(t => (
          <span key={t} style={{
            fontSize: 9, padding:'2px 6px', borderRadius: 3,
            background: t === 'Required' ? 'var(--warn-soft)' : 'var(--surface-2)',
            color: t === 'Required' ? 'oklch(40% 0.12 65)' : 'var(--ink-3)',
            border: `1px solid ${t === 'Required' ? 'color-mix(in oklch, var(--warn) 30%, transparent)' : 'var(--border)'}`,
            textTransform:'uppercase', letterSpacing:'0.06em', fontWeight: 500,
          }}>{t}</span>
        ))}
      </div>
    </div>
  );
};

Object.assign(window, { Playbook });
