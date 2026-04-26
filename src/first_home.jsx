// First-time user home — three clean CTAs, no duplicates.

const FirstTimeHome = ({ setScreen }) => {
  const hour = new Date().getHours();
  const greet = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';

  return (
    <div style={{maxWidth: 560, margin:'0 auto', padding:'64px 32px 80px'}}>

      {/* Header */}
      <div style={{marginBottom: 40}}>
        <div style={{fontSize: 11, color:'var(--accent-ink)', textTransform:'uppercase', letterSpacing:'0.1em', fontWeight: 600, marginBottom: 10}}>
          Welcome to Atlas
        </div>
        <h1 className="serif" style={{margin:'0 0 14px', fontSize: 48, fontWeight: 400, letterSpacing:'-0.02em', lineHeight: 1.05}}>
          {greet}.<br/>
          <span style={{color:'var(--ink-3)'}}>Let's get your AI<br/>idea moving.</span>
        </h1>
        <div style={{color:'var(--ink-2)', fontSize: 14, lineHeight: 1.6}}>
          Atlas is your copilot for the enterprise AI playbook — guiding you from first idea all the way through governance and intake.
        </div>
      </div>

      {/* 3 CTAs — exactly once each */}
      <div style={{display:'flex', flexDirection:'column', gap:10}}>

        {/* 1 — Submit (primary, orange) */}
        <button onClick={() => setScreen('idea')} style={{
          display:'flex', alignItems:'center', gap:14, padding:'18px 20px',
          background:'var(--accent)', color:'white', border:'none', borderRadius:10,
          cursor:'pointer', textAlign:'left', transition:'opacity 120ms',
        }}
        onMouseEnter={e => e.currentTarget.style.opacity='0.88'}
        onMouseLeave={e => e.currentTarget.style.opacity='1'}
        >
          <div style={{width:38, height:38, borderRadius:8, background:'rgba(255,255,255,0.18)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0}}>
            <I.spark size={18}/>
          </div>
          <div style={{flex:1}}>
            <div style={{fontSize:14.5, fontWeight:700, marginBottom:2}}>Submit a new idea to IMP</div>
            <div style={{fontSize:12.5, opacity:0.8, lineHeight:1.4}}>Atlas shapes your idea, checks for overlaps, and guides you through every gate.</div>
          </div>
          <I.arrow size={16} style={{opacity:0.6, flexShrink:0}}/>
        </button>

        {/* 2 — Browse playbook (secondary) */}
        <button onClick={() => setScreen('playbook')} style={{
          display:'flex', alignItems:'center', gap:14, padding:'16px 20px',
          background:'var(--surface)', border:'1px solid var(--border)', borderRadius:10,
          cursor:'pointer', textAlign:'left', transition:'border-color 120ms',
        }}
        onMouseEnter={e => e.currentTarget.style.borderColor='var(--border-2)'}
        onMouseLeave={e => e.currentTarget.style.borderColor='var(--border)'}
        >
          <div style={{width:38, height:38, borderRadius:8, background:'var(--surface-2)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0}}>
            <I.book size={18} style={{color:'var(--ink-3)'}}/>
          </div>
          <div style={{flex:1}}>
            <div style={{fontSize:14.5, fontWeight:600, marginBottom:2, color:'var(--ink)'}}>Browse the playbook</div>
            <div style={{fontSize:12.5, color:'var(--ink-3)', lineHeight:1.4}}>127 slides across 5 sections — Big Idea to Launch.</div>
          </div>
          <I.arrow size={16} style={{color:'var(--ink-4)', flexShrink:0}}/>
        </button>

        {/* 3 — Understand governance (secondary) */}
        <button onClick={() => setScreen('governance')} style={{
          display:'flex', alignItems:'center', gap:14, padding:'16px 20px',
          background:'var(--surface)', border:'1px solid var(--border)', borderRadius:10,
          cursor:'pointer', textAlign:'left', transition:'border-color 120ms',
        }}
        onMouseEnter={e => e.currentTarget.style.borderColor='var(--border-2)'}
        onMouseLeave={e => e.currentTarget.style.borderColor='var(--border)'}
        >
          <div style={{width:38, height:38, borderRadius:8, background:'var(--surface-2)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0}}>
            <I.gov size={18} style={{color:'var(--ink-3)'}}/>
          </div>
          <div style={{flex:1}}>
            <div style={{fontSize:14.5, fontWeight:600, marginBottom:2, color:'var(--ink)'}}>Understand governance & advisory before you start</div>
            <div style={{fontSize:12.5, color:'var(--ink-3)', lineHeight:1.4}}>See which governing bodies and advisory groups apply, and when.</div>
          </div>
          <I.arrow size={16} style={{color:'var(--ink-4)', flexShrink:0}}/>
        </button>
      </div>

      <div style={{marginTop:28, fontSize:12, color:'var(--ink-4)', textAlign:'center', lineHeight:1.5}}>
        Already have a project in flight? Sign in with your company SSO — Atlas will pick up where you left off.
      </div>
    </div>
  );
};

window.FirstTimeHome = FirstTimeHome;
