// Persistent floating Atlas chat widget — available on every screen.
// Triggered by a floating button bottom-right.

const ATLAS_SUGGESTIONS = {
  playbook: [
    "Which section covers data sensitivity classification?",
    "What do I need before submitting to intake?",
    "Find the risk tiering rubric",
    "Show me all Required templates",
  ],
  governance: [
    "Which committees do I need for a Moderate risk POC?",
    "How long does the Ethics Board take to review?",
    "What do I submit to the Architecture Review Board?",
    "When should I book an AI Advisory office hour?",
  ],
  dashboard: [
    "What's my next step on Contract Review Copilot?",
    "Which governance meetings do I need to book?",
    "Am I on track for the Big Idea gate?",
    "Help me prepare my intake submission",
  ],
  default: [
    "What does the playbook say about this?",
    "Which committees apply to my project?",
    "How do I submit a new idea?",
    "What's the difference between POC and MVP gates?",
  ],
};

const ATLAS_RESPONSES = {
  "Which section covers data sensitivity classification?":
    "That's §13 of the Big Idea section — 'Data sensitivity classification' on slide 34. It uses a four-tier system: Public, Internal, Confidential, and Restricted. Your project's tier determines which committees review it.",
  "What do I need before submitting to intake?":
    "Per §18 (slide 44), you need: ① Value hypothesis canvas (§3), ② Data feasibility check (§7), ③ Risk tier assigned (§12), ④ Executive sponsor confirmed. Atlas can pre-fill the intake form once these are complete.",
  "Which committees do I need for a Moderate risk POC?":
    "At POC gate with Moderate risk, the playbook routing matrix (§Gov·2, slide 121) requires: Architecture Review Board, Privacy & Data Council, and Information Security — plus an AI Center of Excellence advisory check.",
  "What's my next step on Contract Review Copilot?":
    "You're on Step 3 of 5 in the Big Idea gate: **Data & model feasibility check** (§7). The key question right now is data sensitivity classification — your contract corpus likely maps to Confidential, which triggers the Privacy Council review path.",
};

const AtlasWidget = ({ screen }) => {
  const [open, setOpen] = React.useState(false);
  const [messages, setMessages] = React.useState([
    { role:'atlas', text: "Hi — I'm Atlas. Ask me anything about the playbook, governance, or your projects. I'll always show you where my answers come from." }
  ]);
  const [input, setInput] = React.useState('');
  const [typing, setTyping] = React.useState(false);
  const bottomRef = React.useRef(null);

  const suggestions = ATLAS_SUGGESTIONS[screen] || ATLAS_SUGGESTIONS.default;

  React.useEffect(() => {
    if (open && bottomRef.current) {
      bottomRef.current.scrollTop = bottomRef.current.scrollHeight;
    }
  }, [messages, open]);

  const sendMessage = (text) => {
    if (!text.trim()) return;
    const userMsg = { role:'user', text };
    setMessages(m => [...m, userMsg]);
    setInput('');
    setTyping(true);
    setTimeout(() => {
      const response = ATLAS_RESPONSES[text] ||
        "Great question. Based on the playbook, let me find the most relevant section for you. The answer likely lives in the Big Idea gate (§7–§13) or the Governance routing matrix (§Gov·2). Want me to open that section?";
      const ref = ARTIFACTS.find(a => text.toLowerCase().includes('data') || text.toLowerCase().includes('risk'));
      setMessages(m => [...m, {
        role:'atlas',
        text: response,
        artifact: ref || null,
      }]);
      setTyping(false);
    }, 900);
  };

  return (
    <>
      {/* Floating trigger button */}
      {!open && (
        <div style={{position:'fixed', bottom:24, right:24, zIndex:1000}}>
          {/* Pulsing ring */}
          <div style={{
            position:'absolute', inset:-6, borderRadius:999,
            border:'2px solid var(--accent)', opacity:0.5,
            animation:'atlasRing 2s ease-out infinite',
          }}/>
          <div style={{
            position:'absolute', inset:-12, borderRadius:999,
            border:'1.5px solid var(--accent)', opacity:0.2,
            animation:'atlasRing 2s ease-out 0.5s infinite',
          }}/>
          <button onClick={() => setOpen(true)} style={{
            position:'relative', width:52, height:52, borderRadius:999,
            background:'var(--ink)', color:'white',
            display:'flex', alignItems:'center', justifyContent:'center',
            boxShadow:'0 4px 20px rgba(0,0,0,0.22)',
            border:'2px solid rgba(255,255,255,0.12)', cursor:'pointer',
            transition:'transform 120ms ease, background 120ms ease',
          }}
          onMouseEnter={e => { e.currentTarget.style.background='var(--accent)'; e.currentTarget.style.transform='scale(1.07)'; }}
          onMouseLeave={e => { e.currentTarget.style.background='var(--ink)'; e.currentTarget.style.transform='scale(1)'; }}
          title="Ask Atlas"
          >
            <I.sparkle size={20}/>
          </button>
          {/* Label tooltip */}
          <div style={{
            position:'absolute', right:60, top:'50%', transform:'translateY(-50%)',
            background:'var(--ink)', color:'white', fontSize:12, fontWeight:600,
            padding:'5px 10px', borderRadius:6, whiteSpace:'nowrap',
            pointerEvents:'none', opacity:0,
            transition:'opacity 150ms',
          }} className="atlas-label">Ask Atlas</div>
        </div>
      )}

      {/* Chat panel */}
      {open && (
        <div style={{
          position:'fixed', bottom:24, right:24, zIndex:1000,
          width:380, height:520,
          background:'var(--surface)', border:'1px solid var(--border-2)',
          borderRadius:14, display:'flex', flexDirection:'column', overflow:'hidden',
          boxShadow:'0 8px 40px -8px rgba(0,0,0,0.22)',
        }}>
          {/* Header */}
          <div style={{
            padding:'12px 14px', borderBottom:'1px solid var(--border)',
            display:'flex', alignItems:'center', gap:10, flexShrink:0,
            background:'var(--ink)',
          }}>
            <div style={{width:28, height:28, borderRadius:7, background:'var(--accent)', color:'white', display:'flex', alignItems:'center', justifyContent:'center'}}>
              <I.sparkle size={14}/>
            </div>
            <div style={{flex:1}}>
              <div style={{fontSize:13, fontWeight:600, color:'white'}}>Atlas</div>
              <div style={{fontSize:11, color:'rgba(255,255,255,0.45)'}}>AI Playbook Copilot</div>
            </div>
            <button onClick={() => setOpen(false)} style={{color:'rgba(255,255,255,0.5)', padding:4}}>
              <I.close size={14}/>
            </button>
          </div>

          {/* Messages */}
          <div ref={bottomRef} style={{flex:1, overflow:'auto', padding:14, display:'flex', flexDirection:'column', gap:10}}>
            {messages.map((m, i) => (
              <div key={i} style={{display:'flex', flexDirection:'column', alignItems: m.role === 'user' ? 'flex-end' : 'flex-start', gap:4}}>
                <div style={{
                  maxWidth:'88%', padding:'9px 12px', fontSize:13, lineHeight:1.5,
                  background: m.role === 'user' ? 'var(--ink)' : 'var(--surface-2)',
                  color: m.role === 'user' ? 'white' : 'var(--ink)',
                  borderRadius: m.role === 'user' ? '10px 10px 2px 10px' : '10px 10px 10px 2px',
                  border: m.role === 'user' ? 'none' : '1px solid var(--border)',
                }}>{m.text}</div>
                {m.artifact && (
                  <div style={{paddingLeft:2}}>
                    <CitationChip artifact={m.artifact} size="sm" onClick={() => {}}/>
                  </div>
                )}
              </div>
            ))}
            {typing && (
              <div style={{display:'flex', alignItems:'flex-start'}}>
                <div style={{
                  padding:'10px 14px', background:'var(--surface-2)', border:'1px solid var(--border)',
                  borderRadius:'10px 10px 10px 2px', display:'flex', gap:4, alignItems:'center',
                }}>
                  {[0,1,2].map(i => (
                    <div key={i} style={{
                      width:5, height:5, borderRadius:999, background:'var(--ink-4)',
                      animation:`bounce 0.9s ${i*0.2}s infinite`,
                    }}/>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Suggestions */}
          {messages.length <= 1 && (
            <div style={{padding:'0 12px 10px', display:'flex', flexWrap:'wrap', gap:6}}>
              {suggestions.map(s => (
                <button key={s} onClick={() => sendMessage(s)} style={{
                  padding:'5px 10px', fontSize:11.5, color:'var(--ink-2)',
                  background:'var(--surface-2)', border:'1px solid var(--border)',
                  borderRadius:999, cursor:'pointer', lineHeight:1.3, textAlign:'left',
                }}>{s}</button>
              ))}
            </div>
          )}

          {/* Composer */}
          <div style={{padding:'10px 12px', borderTop:'1px solid var(--border)', flexShrink:0}}>
            <div style={{display:'flex', gap:8, alignItems:'flex-end', background:'var(--surface-2)', border:'1px solid var(--border-2)', borderRadius:8, padding:'8px 10px'}}>
              <textarea
                value={input} onChange={e => setInput(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(input); }}}
                placeholder="Ask about the playbook, governance, or your project…"
                rows={1} style={{
                  flex:1, border:'none', outline:'none', background:'transparent',
                  resize:'none', fontSize:13, fontFamily:'inherit', lineHeight:1.45,
                  maxHeight:80,
                }}/>
              <button onClick={() => sendMessage(input)} style={{
                width:28, height:28, borderRadius:7, background:'var(--ink)', color:'white',
                display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0,
                border:'none', cursor:'pointer',
              }}>
                <I.send size={12}/>
              </button>
            </div>
            <div style={{fontSize:11, color:'var(--ink-4)', marginTop:6, textAlign:'center'}}>
              Answers grounded in the Enterprise AI Playbook v3.2
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes bounce {
          0%, 80%, 100% { transform: scale(0.8); opacity: 0.4; }
          40% { transform: scale(1.1); opacity: 1; }
        }
        @keyframes atlasRing {
          0%   { transform: scale(1);    opacity: 0.5; }
          70%  { transform: scale(1.45); opacity: 0; }
          100% { transform: scale(1.45); opacity: 0; }
        }
        .atlas-fab-wrap:hover .atlas-label { opacity: 1 !important; }
      `}</style>
    </>
  );
};

window.AtlasWidget = AtlasWidget;
