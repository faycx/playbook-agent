// Active stage-gate workspace — the main split view.
// Left: chat + step guidance. Right: artifact viewer (the playbook slide being referenced).

const Workspace = ({ project, setScreen }) => {
  const [activeArtifact, setActiveArtifact] = React.useState(ARTIFACTS[1]); // feasibility check
  const [input, setInput] = React.useState('');

  const stage = STAGES.find(s => s.key === project.stage);
  const steps = STAGE_STEPS[project.stage];
  const activeStep = steps.find(s => s.status === 'doing') || steps[0];

  return (
    <div style={{display:'flex', height:'100%', overflow:'hidden'}}>
      {/* Center column: project context + conversation */}
      <div style={{flex: 1.4, display:'flex', flexDirection:'column', overflow:'hidden', borderRight:'1px solid var(--border)'}}>
        {/* Project header */}
        <div style={{padding:'16px 24px', borderBottom:'1px solid var(--border)', flexShrink: 0}}>
          <div style={{display:'flex', alignItems:'center', gap: 10, marginBottom: 6}}>
            <Badge tone="accent" size="sm">{stage.num} · {stage.name}</Badge>
            <StageRisk tier={project.risk}/>
            <div style={{flex:1}}/>
            <Button size="sm" variant="ghost" icon={<I.users size={13}/>}>Share</Button>
            <Button size="sm" variant="secondary" iconRight={<I.ext size={12}/>}>Open in Intake platform</Button>
          </div>
          <div style={{display:'flex', alignItems:'center', gap: 12}}>
            <h2 style={{margin:0, fontSize: 20, fontWeight: 600, letterSpacing:'-0.01em'}}>{project.name}</h2>
            <div style={{fontSize: 12, color:'var(--ink-3)'}}>· {project.org} · {project.owner}</div>
          </div>
        </div>

        {/* Stage gate journey strip */}
        <div style={{padding:'12px 16px', borderBottom:'1px solid var(--border)', background:'var(--surface-2)', flexShrink:0}}>
          <StageGateJourney currentStage={project.stage} progress={project.stageProgress} compact onStep={()=>{}}/>
        </div>

        {/* Current step + conversation */}
        <div style={{flex:1, overflow:'auto', padding: '20px 24px'}}>
          {/* Step breakdown */}
          <Card padding={18} style={{marginBottom: 16}}>
            <div style={{display:'flex', alignItems:'flex-start', gap: 12}}>
              <div style={{flex:1}}>
                <div style={{fontSize: 11, color:'var(--ink-3)', textTransform:'uppercase', letterSpacing:'0.08em', fontWeight:500, marginBottom: 4}}>Active step · 3 of 5</div>
                <div style={{fontSize: 16, fontWeight: 600, marginBottom: 8}}>Data & model feasibility check</div>
                <div style={{fontSize: 13, color:'var(--ink-2)', lineHeight: 1.55, marginBottom: 12}}>
                  Confirm the data you need exists, is accessible, and that the problem is actually ML-shaped. Five sub-questions; Atlas can co-draft each answer.
                </div>
                <div style={{display:'flex', flexDirection:'column', gap: 2}}>
                  {[
                    { label:'Does the necessary data exist?', state:'done' },
                    { label:'Who owns the data? Can we access it?', state:'done' },
                    { label:'Is the data sensitivity class known?', state:'doing' },
                    { label:'Is the problem actually ML-shaped?', state:'todo' },
                    { label:'What\'s the simplest baseline?', state:'todo' },
                  ].map((q, i) => <SubStep key={i} {...q}/>)}
                </div>
              </div>
              <div style={{width: 1, background:'var(--border)', alignSelf:'stretch'}}/>
              <div style={{width: 180, flexShrink: 0}}>
                <div style={{fontSize: 11, color:'var(--ink-3)', textTransform:'uppercase', letterSpacing:'0.08em', fontWeight:500, marginBottom: 8}}>Referenced from</div>
                <button onClick={() => setActiveArtifact(ARTIFACTS[1])} style={{
                  display:'block', textAlign:'left', width:'100%', padding: 10,
                  background: activeArtifact.id === 'pb-007' ? 'var(--accent-soft)' : 'var(--surface-2)',
                  border: `1px solid ${activeArtifact.id === 'pb-007' ? 'color-mix(in oklch, var(--accent) 30%, transparent)' : 'var(--border)'}`,
                  borderRadius: 8, marginBottom: 6,
                }}>
                  <div style={{fontSize: 11, fontFamily:'JetBrains Mono, monospace', color:'var(--ink-3)', marginBottom: 3}}>§7 · pg.22</div>
                  <div style={{fontSize: 12.5, fontWeight: 500, color:'var(--ink)'}}>Data & model feasibility check</div>
                </button>
                <button onClick={() => setActiveArtifact(ARTIFACTS[2])} style={{
                  display:'block', textAlign:'left', width:'100%', padding: 10,
                  background: activeArtifact.id === 'pb-012' ? 'var(--accent-soft)' : 'var(--surface-2)',
                  border: `1px solid ${activeArtifact.id === 'pb-012' ? 'color-mix(in oklch, var(--accent) 30%, transparent)' : 'var(--border)'}`,
                  borderRadius: 8,
                }}>
                  <div style={{fontSize: 11, fontFamily:'JetBrains Mono, monospace', color:'var(--ink-3)', marginBottom: 3}}>§12 · pg.31</div>
                  <div style={{fontSize: 12.5, fontWeight: 500, color:'var(--ink)'}}>Risk tiering rubric</div>
                </button>
              </div>
            </div>
          </Card>

          {/* Conversation */}
          <div style={{display:'flex', flexDirection:'column', gap: 14}}>
            <AgentMessage>
              <div style={{fontSize: 14, lineHeight: 1.55}}>
                You're on <strong>question 3: data sensitivity</strong>. The playbook's risk tiering rubric{' '}
                <CitationChip size="sm" artifact={ARTIFACTS[2]}/> uses four levels — Public, Internal, Confidential, Restricted — and the classification drives which committees review your POC.
              </div>
              <div style={{fontSize: 14, lineHeight: 1.55, marginTop: 10}}>
                Your contract corpus contains commercial terms and counterparty PII, which per §12.3 maps to <strong>Confidential</strong>. That means:
              </div>
              <ul style={{margin:'8px 0 0', paddingLeft: 18, color:'var(--ink-2)', fontSize: 13.5, lineHeight: 1.6}}>
                <li>Privacy & Data Council sign-off before POC</li>
                <li>No external LLM calls without a DPA + BAA in place</li>
                <li>Self-assessed risk tier: <Badge tone="warn" size="sm">Moderate</Badge></li>
              </ul>
            </AgentMessage>

            <UserMessage>
              Can we use an external LLM if we redact the PII before sending?
            </UserMessage>

            <AgentMessage>
              <div style={{fontSize: 14, lineHeight: 1.55}}>
                Yes — but redaction is itself a design decision that Privacy & Data Council needs to approve. Per the playbook{' '}
                <CitationChip size="sm" artifact={ARTIFACTS[4]}/>, you'd document:
              </div>
              <ol style={{margin:'10px 0 0', paddingLeft: 20, color:'var(--ink-2)', fontSize: 13.5, lineHeight: 1.6}}>
                <li>What fields are redacted (entity list)</li>
                <li>How you verify redaction (test set with known-PII)</li>
                <li>Residual risk if redaction fails</li>
              </ol>
              <div style={{marginTop: 12, display:'flex', gap: 8, flexWrap:'wrap'}}>
                <Button size="sm" variant="soft" icon={<I.bolt size={13}/>}>Draft redaction design note</Button>
                <Button size="sm" variant="secondary">Schedule Privacy office hours</Button>
              </div>
            </AgentMessage>
          </div>
        </div>

        {/* Composer */}
        <div style={{padding: 16, borderTop:'1px solid var(--border)', background:'var(--surface)'}}>
          <div style={{
            display:'flex', alignItems:'flex-end', gap: 10,
            padding:'10px 12px', background:'var(--surface-2)',
            border:'1px solid var(--border-2)', borderRadius: 10,
          }}>
            <textarea
              value={input} onChange={e => setInput(e.target.value)}
              placeholder="Ask Atlas about this step, or paste a draft answer…"
              rows={1} style={{
                flex:1, border:'none', outline:'none', background:'transparent',
                resize:'none', fontSize: 13.5, fontFamily:'inherit', lineHeight:1.5,
                maxHeight: 120,
              }}/>
            <div style={{display:'flex', gap: 4, alignItems:'center'}}>
              <button style={{color:'var(--ink-3)', padding: 4}} title="Attach artifact"><I.link size={16}/></button>
              <Button variant="primary" size="sm" icon={<I.send size={13}/>}>Send</Button>
            </div>
          </div>
          <div style={{display:'flex', gap: 8, marginTop: 10, flexWrap:'wrap'}}>
            {['What data do I need for this?', 'Which committees apply at Moderate risk?', 'Summarize the playbook requirements'].map(s => (
              <button key={s} onClick={() => setInput(s)} style={{
                padding:'5px 10px', fontSize: 12, color:'var(--ink-2)',
                background:'var(--surface-2)', border:'1px solid var(--border)',
                borderRadius: 999,
              }}>{s}</button>
            ))}
          </div>
        </div>
      </div>

      {/* Right column: Artifact viewer (live playbook slide) */}
      <div style={{width: 440, flexShrink:0, display:'flex', flexDirection:'column', background:'var(--surface-2)', overflow:'hidden'}}>
        <div style={{padding:'14px 20px', borderBottom:'1px solid var(--border)', display:'flex', alignItems:'center', gap:8}}>
          <I.book size={15}/>
          <div style={{fontSize: 13, fontWeight: 600, flex:1}}>Playbook reference</div>
          <Button size="sm" variant="ghost" icon={<I.ext size={12}/>}>Open full</Button>
        </div>
        <div style={{flex:1, overflow:'auto', padding: 20}}>
          <ArtifactViewer artifact={activeArtifact}/>
        </div>
      </div>
    </div>
  );
};

const SubStep = ({ label, state }) => {
  const color = state === 'done' ? 'var(--ok)' : state === 'doing' ? 'var(--accent)' : 'var(--ink-4)';
  return (
    <div style={{display:'flex', alignItems:'center', gap: 8, padding:'5px 0', fontSize: 13}}>
      {state === 'done' ? (
        <div style={{width:14, height:14, borderRadius:999, background:'var(--ok)', color:'white', display:'flex', alignItems:'center', justifyContent:'center'}}>
          <I.check size={9} stroke={2.6}/>
        </div>
      ) : state === 'doing' ? (
        <div style={{width:14, height:14, borderRadius:999, border:'2px solid var(--accent)', background:'var(--surface)'}}/>
      ) : (
        <div style={{width:14, height:14, borderRadius:999, border:'1.5px solid var(--border-2)', background:'var(--surface)'}}/>
      )}
      <span style={{color: state === 'todo' ? 'var(--ink-3)' : 'var(--ink)', fontWeight: state === 'doing' ? 500 : 400}}>{label}</span>
      {state === 'doing' && <Badge tone="accent" size="sm">Now</Badge>}
    </div>
  );
};

const AgentMessage = ({ children }) => (
  <div style={{display:'flex', gap: 10}}>
    <div style={{
      width: 28, height: 28, borderRadius: 7, flexShrink:0,
      background:'var(--ink)', color:'var(--surface)',
      display:'flex', alignItems:'center', justifyContent:'center',
    }}><I.sparkle size={14}/></div>
    <div style={{flex:1}}>
      <div style={{fontSize: 12, color:'var(--ink-3)', marginBottom: 4, fontWeight: 500}}>Atlas</div>
      <div style={{color:'var(--ink)'}}>{children}</div>
    </div>
  </div>
);

const UserMessage = ({ children }) => (
  <div style={{display:'flex', gap: 10, justifyContent:'flex-end'}}>
    <div style={{maxWidth:'80%'}}>
      <div style={{fontSize: 12, color:'var(--ink-3)', marginBottom: 4, fontWeight: 500, textAlign:'right'}}>You</div>
      <div style={{
        background:'var(--surface)', border:'1px solid var(--border)',
        padding:'10px 14px', borderRadius: 10, fontSize: 14, lineHeight: 1.5,
      }}>{children}</div>
    </div>
  </div>
);

// A faux playbook slide — mimics the PowerPoint it was lifted from.
const ArtifactViewer = ({ artifact }) => (
  <div>
    <div style={{display:'flex', alignItems:'center', gap: 8, marginBottom: 12}}>
      <Badge tone="neutral" size="sm"><span className="mono" style={{fontSize:10}}>§{artifact.section.split('§')[1]}</span></Badge>
      <div style={{fontSize: 12, color:'var(--ink-3)'}}>Slide {artifact.slide} of 127</div>
      <div style={{flex:1}}/>
      <button style={{color:'var(--ink-3)', padding: 4}} title="Previous"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M15 6l-6 6 6 6"/></svg></button>
      <button style={{color:'var(--ink-3)', padding: 4}} title="Next"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M9 6l6 6-6 6"/></svg></button>
    </div>

    {/* Slide mock — 16:9 */}
    <div style={{
      aspectRatio:'16/9', background:'white', border:'1px solid var(--border-2)',
      borderRadius: 8, padding: 20, boxShadow:'0 1px 0 var(--border)',
      display:'flex', flexDirection:'column', gap: 12, position:'relative',
      overflow:'hidden',
    }}>
      <div style={{position:'absolute', top: 10, right: 12, fontSize: 9, color:'var(--ink-4)', fontFamily:'JetBrains Mono, monospace'}}>
        ENTERPRISE AI PLAYBOOK v3.2
      </div>
      <div style={{fontSize: 9, fontFamily:'JetBrains Mono, monospace', color:'var(--accent-ink)', fontWeight:500, letterSpacing:'0.08em'}}>
        {artifact.section.toUpperCase()}
      </div>
      <div style={{fontSize: 16, fontWeight: 600, color:'var(--ink)', letterSpacing:'-0.01em', lineHeight: 1.2}}>
        {artifact.title}
      </div>
      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap: 8, marginTop: 4}}>
        {['Data availability','Data ownership','Sensitivity class','ML-shaped?'].map(x => (
          <div key={x} style={{
            padding: '8px 10px', background: 'oklch(97% 0.01 255)',
            border:'1px solid oklch(92% 0.02 255)', borderRadius: 4,
            fontSize: 10, color:'var(--ink-2)', fontWeight: 500,
          }}>{x}</div>
        ))}
      </div>
      <div style={{display:'flex', gap: 6, marginTop: 'auto', fontSize: 9, color:'var(--ink-3)'}}>
        <span style={{padding:'2px 6px', background:'var(--surface-2)', borderRadius: 3}}>Required at: Big Idea · §7</span>
        <span style={{padding:'2px 6px', background:'var(--surface-2)', borderRadius: 3}}>Owner: AI Center of Excellence</span>
      </div>
    </div>

    {/* Summary + quick actions */}
    <div style={{marginTop: 16}}>
      <div style={{fontSize: 13, color:'var(--ink-2)', lineHeight: 1.55, marginBottom: 12}}>{artifact.summary}</div>
      <div style={{display:'flex', gap: 8, flexWrap:'wrap'}}>
        <Button size="sm" variant="secondary" icon={<I.file size={13}/>}>Open template</Button>
        <Button size="sm" variant="ghost">See related</Button>
      </div>
    </div>

    {/* Pulled quotes */}
    <div style={{marginTop: 20, padding: 14, background:'var(--surface)', border:'1px solid var(--border)', borderRadius: 8}}>
      <div style={{fontSize: 11, color:'var(--ink-3)', textTransform:'uppercase', letterSpacing:'0.08em', fontWeight:500, marginBottom: 8}}>What Atlas used</div>
      <div style={{fontSize: 12.5, color:'var(--ink-2)', lineHeight: 1.55, paddingLeft: 10, borderLeft:'2px solid var(--accent)'}}>
        "If the data contains counterparty PII or commercial terms under NDA, classify as Confidential and route to Privacy & Data Council before POC begins."
      </div>
      <div style={{fontSize: 11, color:'var(--ink-4)', marginTop: 8, fontFamily:'JetBrains Mono, monospace'}}>§12.3 · excerpt</div>
    </div>
  </div>
);

Object.assign(window, { Workspace });
