// Form co-fill screen — the moment where the agent pre-fills the intake form
// and routes the user back to the actual intake platform.

const FormCoFill = ({ setScreen }) => {
  const [values, setValues] = React.useState(
    Object.fromEntries(INTAKE_FIELDS.map(f => [f.id, f.prefill]))
  );
  const [accepted, setAccepted] = React.useState(
    Object.fromEntries(INTAKE_FIELDS.map(f => [f.id, f.id !== 'f3' && f.id !== 'f7']))
  );
  const [submitted, setSubmitted] = React.useState(false);

  const toFill = INTAKE_FIELDS.filter(f => !accepted[f.id]).length;
  const totalPct = Math.round((INTAKE_FIELDS.length - toFill) / INTAKE_FIELDS.length * 100);

  return (
    <div style={{display:'flex', height:'100%', overflow:'hidden'}}>
      <div style={{flex:1, overflow:'auto'}}>
        <div style={{maxWidth: 720, margin:'0 auto', padding:'28px 32px 60px'}}>
          <div style={{display:'flex', alignItems:'center', gap: 10, marginBottom: 6}}>
            <Badge tone="accent" size="sm">01 · Big Idea</Badge>
            <div style={{fontSize: 12, color:'var(--ink-3)'}}>Step 5 of 5 — Intake submission</div>
          </div>
          <h1 className="serif" style={{margin:'0 0 6px', fontSize: 30, fontWeight: 400, letterSpacing:'-0.01em'}}>
            Submit to the AI Intake platform
          </h1>
          <div style={{color:'var(--ink-2)', fontSize: 14, maxWidth: 560, marginBottom: 20}}>
            Atlas drafted {INTAKE_FIELDS.length} fields from your conversation so far. Review each, edit if needed, then submit.
          </div>

          {/* Progress */}
          <Card padding={14} style={{marginBottom: 20, display:'flex', alignItems:'center', gap: 16}}>
            <div style={{width: 40, height: 40, borderRadius: 999, background:'var(--surface-2)', display:'flex', alignItems:'center', justifyContent:'center', color:'var(--accent)'}}>
              <I.sparkle size={18}/>
            </div>
            <div style={{flex:1}}>
              <div style={{fontSize: 13, fontWeight: 500, marginBottom: 2}}>Atlas drafted {INTAKE_FIELDS.length - toFill} of {INTAKE_FIELDS.length} fields</div>
              <div style={{fontSize: 12, color:'var(--ink-3)'}}>{toFill} still need your review. Fields with <Dot color="var(--accent)" size={5}/> are pre-filled suggestions.</div>
            </div>
            <div style={{fontFamily:'JetBrains Mono, monospace', fontSize: 20, fontWeight: 500, color:'var(--ink)'}}>{totalPct}%</div>
          </Card>

          {/* Fields */}
          <div style={{display:'flex', flexDirection:'column', gap: 14}}>
            {INTAKE_FIELDS.map(f => (
              <IntakeField key={f.id} field={f}
                value={values[f.id]} onChange={v => setValues({...values, [f.id]: v})}
                accepted={accepted[f.id]} onAccept={() => setAccepted({...accepted, [f.id]: true})}/>
            ))}
          </div>

          <div style={{display:'flex', alignItems:'center', gap: 10, marginTop: 28, paddingTop: 20, borderTop: '1px solid var(--border)'}}>
            <Button variant="secondary" onClick={() => setScreen('idea')}>← Back</Button>
            <div style={{flex:1}}/>
            <div style={{fontSize: 12, color:'var(--ink-3)', marginRight: 6}}>
              Submitting will route you to the <strong style={{color:'var(--ink-2)'}}>AI Intake platform</strong>.
            </div>
            <Button variant="primary" iconRight={<I.ext size={13}/>} onClick={() => setSubmitted(true)}>
              Submit to intake
            </Button>
          </div>
        </div>
      </div>

      {/* Right: Routing preview */}
      <div style={{width: 360, flexShrink:0, borderLeft:'1px solid var(--border)', background:'var(--surface-2)', overflow:'auto', padding: 20}}>
        <div style={{fontSize: 13, fontWeight: 600, marginBottom: 4, display:'flex', alignItems:'center', gap: 8}}>
          <I.route size={15}/> What happens next
        </div>
        <div style={{fontSize: 12, color:'var(--ink-3)', marginBottom: 16, lineHeight:1.55}}>
          Based on your <strong style={{color:'var(--ink-2)'}}>Moderate risk · Confidential data</strong> classification, the playbook routes your idea to:
        </div>

        <RoutingStep num="1" committee={COMMITTEES[5]} action="Portfolio intake review" eta="3 business days" state="next"/>
        <RoutingConnector/>
        <RoutingStep num="2" committee={COMMITTEES[0]} action="Ethics pre-screen" eta="5 business days" state="queued"/>
        <RoutingConnector/>
        <RoutingStep num="3" committee={null} action="POC gate review" eta="If cleared" state="queued"/>

        <Divider style={{margin:'20px 0'}}/>

        <div style={{fontSize: 12, color:'var(--ink-3)', lineHeight:1.55}}>
          <strong style={{color:'var(--ink-2)'}}>Atlas stays with you.</strong> You'll get a DM in Atlas whenever a committee responds, and you can reply here without leaving the intake platform.
        </div>
      </div>

      {submitted && <SubmitSuccessModal onClose={() => { setSubmitted(false); setScreen('dashboard'); }}/>}
    </div>
  );
};

const IntakeField = ({ field, value, onChange, accepted, onAccept }) => {
  const showAIBadge = !accepted;
  return (
    <div style={{
      padding: 14, background:'var(--surface)',
      border: `1px solid ${showAIBadge ? 'color-mix(in oklch, var(--accent) 25%, transparent)' : 'var(--border)'}`,
      borderRadius: 10,
      boxShadow: showAIBadge ? '0 0 0 3px color-mix(in oklch, var(--accent) 8%, transparent)' : 'none',
    }}>
      <div style={{display:'flex', alignItems:'center', gap: 8, marginBottom: 6}}>
        <label style={{fontSize: 12.5, fontWeight: 500}}>{field.label}</label>
        {field.required && <span style={{fontSize: 10, color:'var(--danger)'}}>required</span>}
        <div style={{flex:1}}/>
        {showAIBadge && (
          <div style={{display:'flex', alignItems:'center', gap: 4, fontSize: 10.5, color:'var(--accent-ink)', fontWeight: 500}}>
            <I.sparkle size={11}/> Drafted by Atlas — review
          </div>
        )}
        {accepted && (
          <div style={{display:'flex', alignItems:'center', gap: 4, fontSize: 10.5, color:'oklch(38% 0.11 150)'}}>
            <I.check size={11} stroke={2.2}/> Accepted
          </div>
        )}
      </div>
      {field.type === 'long' ? (
        <textarea value={value} onChange={e => onChange(e.target.value)} rows={3} style={{...inputStyle, resize:'vertical', fontFamily:'inherit'}}/>
      ) : field.type === 'select' ? (
        <select value={value} onChange={e => onChange(e.target.value)} style={inputStyle}>
          {field.options.map(o => <option key={o} value={o}>{o}</option>)}
        </select>
      ) : (
        <input value={value} onChange={e => onChange(e.target.value)} style={inputStyle}/>
      )}
      {showAIBadge && (
        <div style={{display:'flex', gap: 6, marginTop: 8}}>
          <Button size="sm" variant="soft" icon={<I.check size={12}/>} onClick={onAccept}>Accept</Button>
          <Button size="sm" variant="ghost">Why this?</Button>
        </div>
      )}
    </div>
  );
};

const RoutingStep = ({ num, committee, action, eta, state }) => (
  <div style={{display:'flex', gap: 10}}>
    <div style={{
      width: 22, height: 22, borderRadius: 999, flexShrink:0,
      background: state === 'next' ? 'var(--accent)' : 'var(--surface-3)',
      color: state === 'next' ? 'white' : 'var(--ink-3)',
      fontSize: 11, fontWeight: 600, fontFamily:'JetBrains Mono, monospace',
      display:'flex', alignItems:'center', justifyContent:'center',
    }}>{num}</div>
    <div style={{flex:1, paddingTop: 1}}>
      <div style={{fontSize: 13, fontWeight: 500, marginBottom: 2}}>{action}</div>
      {committee && (
        <div style={{fontSize: 12, color:'var(--ink-3)', marginBottom: 4}}>{committee.name} · Lead: {committee.lead}</div>
      )}
      <div style={{fontSize: 11, color:'var(--ink-4)', fontFamily:'JetBrains Mono, monospace'}}>
        ETA {eta}
      </div>
    </div>
  </div>
);
const RoutingConnector = () => (
  <div style={{width: 1, height: 16, background:'var(--border-2)', marginLeft: 11, margin: '4px 0 4px 11px'}}/>
);

const SubmitSuccessModal = ({ onClose }) => (
  <div style={{
    position:'fixed', inset:0, background:'oklch(20% 0.01 80 / 0.3)',
    display:'flex', alignItems:'center', justifyContent:'center', zIndex: 30, padding: 24,
  }}>
    <Card style={{maxWidth: 460, padding: 24, boxShadow:'0 20px 60px -20px oklch(20% 0.01 80 / 0.25)'}}>
      <div style={{
        width: 48, height: 48, borderRadius: 999,
        background: 'var(--ok-soft)', color: 'var(--ok)',
        display:'flex', alignItems:'center', justifyContent:'center', marginBottom: 16,
      }}>
        <I.check size={22} stroke={2.2}/>
      </div>
      <div className="serif" style={{fontSize: 24, fontWeight: 400, marginBottom: 8}}>Submitted to intake</div>
      <div style={{fontSize: 14, color:'var(--ink-2)', lineHeight: 1.55, marginBottom: 20}}>
        Your idea is now in the AI intake platform as <span className="mono" style={{background:'var(--surface-2)', padding:'1px 6px', borderRadius:4}}>AI-2026-0147</span>. Portfolio Committee review starts Monday.
      </div>
      <div style={{display:'flex', gap: 8}}>
        <Button variant="primary" iconRight={<I.ext size={13}/>} onClick={onClose}>Open in Intake platform</Button>
        <Button variant="secondary" onClick={onClose}>Back to home</Button>
      </div>
    </Card>
  </div>
);

Object.assign(window, { FormCoFill });
