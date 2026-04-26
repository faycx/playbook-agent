// Big Idea capture — split view: agent shaping on left, similar projects panel on right.

const IdeaCapture = ({ setScreen, agent }) => {
  const [step, setStep] = React.useState(1); // 1 = describe, 2 = shape, 3 = similar, 4 = routing
  const [idea, setIdea] = React.useState({
    title: 'Contract Review Copilot',
    problem: 'Vendor contract reviews are slow and inconsistent. Reviewers miss non-standard clauses.',
    users: 'Contract managers in Legal Ops',
    value: '',
  });

  return (
    <div style={{display:'flex', flexDirection:'column', height:'100%'}}>
      {/* Header */}
      <div style={{padding:'20px 32px 14px', borderBottom:'1px solid var(--border)'}}>
        <div style={{display:'flex', alignItems:'center', gap: 10, marginBottom: 6}}>
          <Badge tone="accent" size="sm">01 · Big Idea</Badge>
          <div style={{fontSize: 12, color:'var(--ink-3)'}}>Step 1 of 5 — Problem framing</div>
        </div>
        <h1 className="serif" style={{margin:'0 0 6px', fontSize: 30, fontWeight: 400, letterSpacing:'-0.01em'}}>What's the idea?</h1>
        <div style={{color:'var(--ink-2)', fontSize: 14, maxWidth: 640}}>
          Describe what you're trying to build in plain language. Atlas will shape it into a value hypothesis and check for overlaps with existing projects.
        </div>
      </div>

      <div style={{flex:1, display:'flex', overflow:'hidden'}}>
        {/* Left: idea shaping */}
        <div style={{flex: 1.2, padding: '24px 32px', overflow:'auto'}}>
          <div style={{maxWidth: 620}}>
            <Field label="Working title">
              <input value={idea.title} onChange={e => setIdea({...idea, title: e.target.value})}
                style={inputStyle}/>
            </Field>

            <Field label="Problem you're solving" hint="One or two sentences. What's broken today, and for whom?">
              <textarea value={idea.problem} onChange={e => setIdea({...idea, problem: e.target.value})}
                rows={3} style={{...inputStyle, resize:'vertical', fontFamily:'inherit'}}/>
            </Field>

            {/* Agent shaping suggestion */}
            <AgentInline>
              <div style={{fontSize: 13.5, color:'var(--ink)', lineHeight: 1.5}}>
                Good start. A strong value hypothesis needs a <em>measurable</em> outcome. Based on the playbook's{' '}
                <CitationChip size="sm" artifact={ARTIFACTS[0]} onClick={() => {}}/>, try this:
              </div>
              <div style={{
                marginTop: 10, padding: 12, background:'var(--surface)',
                border:'1px solid var(--border)', borderRadius: 8, fontSize: 13.5, color:'var(--ink)',
                lineHeight: 1.55,
              }}>
                "For <strong>contract managers</strong>, reviewing a vendor contract takes <strong>~40 minutes</strong> and misses non-standard clauses <strong>~8%</strong> of the time. An LLM-assisted reviewer could cut review time by <strong>45%</strong> and reduce missed clauses to <strong>under 2%</strong>."
              </div>
              <div style={{display:'flex', gap: 8, marginTop: 10}}>
                <Button size="sm" variant="accent" icon={<I.check size={13}/>} onClick={() => setStep(2)}>Use this</Button>
                <Button size="sm" variant="ghost">Refine</Button>
              </div>
            </AgentInline>

            <Field label="Target user">
              <input value={idea.users} onChange={e => setIdea({...idea, users: e.target.value})}
                style={inputStyle}/>
            </Field>

            <Field label="Primary value metric" hint="What improves, by how much, and how will you measure it?">
              <input placeholder="e.g. Avg. review time per contract, target −45%"
                value={idea.value} onChange={e => setIdea({...idea, value: e.target.value})}
                style={inputStyle}/>
            </Field>

            <div style={{display:'flex', gap: 10, marginTop: 24, paddingTop: 20, borderTop:'1px solid var(--border)'}}>
              <Button variant="secondary" onClick={() => setScreen('dashboard')}>Save draft</Button>
              <div style={{flex:1}}/>
              <Button variant="primary" iconRight={<I.arrow size={13}/>} onClick={() => setScreen('form')}>
                Continue to intake
              </Button>
            </div>
          </div>
        </div>

        {/* Right: Similar projects panel (duplicate detection) */}
        <div style={{
          width: 400, flexShrink: 0, borderLeft:'1px solid var(--border)',
          background:'var(--surface-2)', overflow:'auto', padding: 20,
        }}>
          <div style={{display:'flex', alignItems:'center', gap: 8, marginBottom: 4}}>
            <I.branch size={16}/>
            <div style={{fontSize: 13, fontWeight: 600}}>Similar projects</div>
            <Badge tone="warn" size="sm">3 found</Badge>
          </div>
          <div style={{fontSize: 12, color:'var(--ink-3)', marginBottom: 16, lineHeight: 1.5}}>
            Before the Portfolio Committee reviews this, Atlas checks for overlap across the AI intake platform.
          </div>

          {SIMILAR_PROJECTS.map(s => <SimilarProject key={s.id} s={s}/>)}

          <Divider style={{margin:'16px 0'}}/>
          <div style={{fontSize: 12, color:'var(--ink-3)', lineHeight: 1.55, marginBottom: 12}}>
            The <strong style={{color:'var(--ink-2)'}}>AI Portfolio Committee</strong> requires a collaboration exploration for any idea with &gt; 60% overlap.
          </div>
          <Button variant="secondary" size="sm" icon={<I.users size={13}/>}>Request intro to Legal Tech</Button>
        </div>
      </div>
    </div>
  );
};

const inputStyle = {
  width:'100%', padding: '10px 12px',
  background:'var(--surface)', border:'1px solid var(--border-2)',
  borderRadius: 8, fontSize: 14, color:'var(--ink)',
  outline:'none', transition:'border-color 120ms ease',
};

const Field = ({ label, hint, children }) => (
  <div style={{marginBottom: 18}}>
    <div style={{display:'flex', alignItems:'baseline', marginBottom: 6, gap: 8}}>
      <label style={{fontSize: 12.5, fontWeight: 500, color:'var(--ink)'}}>{label}</label>
      {hint && <span style={{fontSize: 11.5, color:'var(--ink-3)'}}>{hint}</span>}
    </div>
    {children}
  </div>
);

const AgentInline = ({ children }) => (
  <div style={{
    margin: '0 0 20px', padding: 14,
    background:'var(--surface-2)', border:'1px solid var(--border)',
    borderLeft: '2px solid var(--accent)',
    borderRadius: 8,
  }}>
    <div style={{display:'flex', alignItems:'center', gap: 6, marginBottom: 8}}>
      <I.sparkle size={12}/>
      <div style={{fontSize: 11, fontWeight: 600, letterSpacing:'0.06em', textTransform:'uppercase', color:'var(--ink-3)'}}>
        Atlas suggestion
      </div>
    </div>
    {children}
  </div>
);

const SimilarProject = ({ s }) => {
  const overlapPct = Math.round(s.overlap * 100);
  const tone = s.overlap > 0.75 ? 'warn' : s.overlap > 0.5 ? 'accent' : 'neutral';
  return (
    <div style={{
      padding: 14, background:'var(--surface)', border:'1px solid var(--border)',
      borderRadius: 10, marginBottom: 10,
    }}>
      <div style={{display:'flex', alignItems:'flex-start', justifyContent:'space-between', gap: 10, marginBottom: 6}}>
        <div style={{flex:1, minWidth:0}}>
          <div style={{fontSize: 13.5, fontWeight: 500, marginBottom: 2}}>{s.name}</div>
          <div style={{fontSize: 11.5, color:'var(--ink-3)'}}>{s.owner} · {STAGES.find(x => x.key === s.stage).name}</div>
        </div>
        <OverlapBar pct={overlapPct} tone={tone}/>
      </div>
      <div style={{fontSize: 12, color:'var(--ink-2)', lineHeight: 1.5, marginTop: 8, marginBottom: 10}}>{s.summary}</div>
      <div style={{display:'flex', flexWrap:'wrap', gap: 4, marginBottom: 10}}>
        {s.overlaps.map(o => (
          <span key={o} style={{
            fontSize: 11, padding:'2px 7px', borderRadius: 4,
            background:'var(--surface-3)', color:'var(--ink-2)', border:'1px solid var(--border)',
          }}>{o}</span>
        ))}
      </div>
      <div style={{
        display:'flex', alignItems:'flex-start', gap: 8,
        padding: 10, background:'var(--accent-soft)', borderRadius: 6,
        fontSize: 12, color:'var(--accent-ink)', lineHeight: 1.5,
      }}>
        <I.sparkle size={12} stroke={1.8} style={{marginTop: 2, flexShrink:0}}/>
        <span>{s.suggestion}</span>
      </div>
    </div>
  );
};

const OverlapBar = ({ pct, tone }) => {
  const color = tone === 'warn' ? 'var(--warn)' : tone === 'accent' ? 'var(--accent)' : 'var(--ink-4)';
  return (
    <div style={{textAlign:'right', flexShrink:0}}>
      <div style={{fontSize: 13, fontWeight: 600, fontFamily:'JetBrains Mono, monospace', color, marginBottom: 3}}>{pct}%</div>
      <div style={{width: 54, height: 3, borderRadius: 999, background:'var(--surface-3)', overflow:'hidden'}}>
        <div style={{height:'100%', width:`${pct}%`, background: color}}/>
      </div>
      <div style={{fontSize: 10, color:'var(--ink-4)', marginTop: 3, textTransform:'uppercase', letterSpacing:'0.05em'}}>overlap</div>
    </div>
  );
};

Object.assign(window, { IdeaCapture });
