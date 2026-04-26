// SSO Login — the very first screen before the app.

const Login = ({ onLogin }) => {
  const [state, setState] = React.useState('idle'); // idle | loading | done
  const [name, setName] = React.useState('');
  const [isNew, setIsNew] = React.useState(null); // null | true | false — detected after SSO

  const handleSSO = () => {
    setState('loading');
    setTimeout(() => {
      // Simulate SSO lookup — "Priya" is a returning user, anyone else is new
      const returning = !name || name.toLowerCase().includes('priya');
      setIsNew(!returning);
      setState('done');
      setTimeout(() => onLogin(!returning ? 'new' : 'returning'), 900);
    }, 1400);
  };

  return (
    <div style={{
      minHeight:'100vh', background:'var(--bg)',
      display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
      padding: 24, position:'relative', overflow:'hidden',
    }}>
      {/* Subtle background grid */}
      <div style={{
        position:'absolute', inset:0, opacity:0.4,
        backgroundImage:'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
        backgroundSize:'48px 48px', pointerEvents:'none',
      }}/>

      {/* Orange accent bar top */}
      <div style={{position:'absolute', top:0, left:0, right:0, height:3, background:'var(--accent)'}}/>

      <div style={{width:'100%', maxWidth:420, position:'relative', zIndex:1}}>
        {/* Logo */}
        <div style={{display:'flex', alignItems:'center', gap:10, marginBottom:40, justifyContent:'center'}}>
          <div style={{
            width:40, height:40, borderRadius:10, background:'var(--ink)',
            display:'flex', alignItems:'center', justifyContent:'center',
          }}>
            <I.logo size={22} style={{color:'var(--accent)'}}/>
          </div>
          <div style={{fontSize:22, fontWeight:700, letterSpacing:'-0.02em', color:'var(--ink)'}}>
            Atlas
          </div>
        </div>

        <Card padding={32} style={{boxShadow:'0 4px 24px rgba(0,0,0,0.07)'}}>
          {state === 'idle' && (
            <>
              <div className="serif" style={{fontSize:28, fontWeight:400, marginBottom:6, letterSpacing:'-0.01em'}}>
                Sign in to Atlas
              </div>
              <div style={{fontSize:14, color:'var(--ink-3)', marginBottom:28, lineHeight:1.5}}>
                Your AI playbook copilot. Use your company SSO to get started.
              </div>

              {/* SSO button — primary */}
              <button onClick={handleSSO} style={{
                width:'100%', padding:'13px 16px',
                background:'var(--ink)', color:'white',
                border:'none', borderRadius:8, fontSize:15, fontWeight:600,
                display:'flex', alignItems:'center', justifyContent:'center', gap:10,
                cursor:'pointer', marginBottom:12, letterSpacing:'-0.005em',
              }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                Continue with Company SSO
              </button>

              <div style={{display:'flex', alignItems:'center', gap:10, margin:'16px 0'}}>
                <div style={{flex:1, height:1, background:'var(--border)'}}/>
                <span style={{fontSize:12, color:'var(--ink-4)'}}>or preview as</span>
                <div style={{flex:1, height:1, background:'var(--border)'}}/>
              </div>

              {/* Demo user picker */}
              <div style={{display:'flex', flexDirection:'column', gap:6}}>
                {[
                  { name:'Priya Shah',     role:'Contributor',    org:'Legal Operations', userState:'returning', avatar:'PS', color:'#e85d26' },
                  { name:'D. Almeida',     role:'Admin',          org:'AI Programme',     userState:'returning', avatar:'DA', color:'#3358c4' },
                  { name:'New employee',   role:'Contributor',    org:'Claims',           userState:'new',       avatar:'?',  color:'#888' },
                ].map(u => (
                  <button key={u.name} onClick={() => {
                    localStorage.removeItem('atlas.userName');
                    localStorage.removeItem('atlas.role');
                    localStorage.removeItem('atlas.userState');
                    onLogin(u.userState, u.name, u.role === 'Admin' ? 'admin' : 'contributor');
                  }} style={{
                    display:'flex', alignItems:'center', gap:12, padding:'10px 12px',
                    background:'var(--surface-2)', border:'1px solid var(--border)',
                    borderRadius:8, textAlign:'left', cursor:'pointer',
                    transition:'border-color 120ms',
                  }}
                  onMouseEnter={e => e.currentTarget.style.borderColor='var(--accent)'}
                  onMouseLeave={e => e.currentTarget.style.borderColor='var(--border)'}
                  >
                    <div style={{
                      width:32, height:32, borderRadius:999, background:u.color,
                      color:'white', display:'flex', alignItems:'center', justifyContent:'center',
                      fontSize:12, fontWeight:700, flexShrink:0,
                    }}>{u.avatar}</div>
                    <div style={{flex:1, minWidth:0}}>
                      <div style={{fontSize:13, fontWeight:600}}>{u.name}</div>
                      <div style={{fontSize:11.5, color:'var(--ink-3)'}}>{u.role} · {u.org}</div>
                    </div>
                    {u.userState === 'new' && <Badge tone="accent" size="sm">First time</Badge>}
                    {u.userState === 'returning' && u.role === 'Admin' && <Badge tone="neutral" size="sm">Admin</Badge>}
                    <I.arrow size={13} style={{color:'var(--ink-4)'}}/>
                  </button>
                ))}
              </div>
            </>
          )}

          {state === 'loading' && (
            <div style={{textAlign:'center', padding:'20px 0'}}>
              <div style={{
                width:40, height:40, borderRadius:999,
                border:'3px solid var(--border)', borderTopColor:'var(--accent)',
                animation:'spin 0.7s linear infinite',
                margin:'0 auto 16px',
              }}/>
              <div style={{fontSize:14, fontWeight:500, color:'var(--ink)'}}>Authenticating via SSO…</div>
              <div style={{fontSize:12, color:'var(--ink-3)', marginTop:4}}>Checking your access level</div>
            </div>
          )}

          {state === 'done' && (
            <div style={{textAlign:'center', padding:'16px 0'}}>
              <div style={{
                width:44, height:44, borderRadius:999, background:'var(--status-done-soft)',
                display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 14px',
              }}>
                <I.check size={20} stroke={2.4} style={{color:'var(--status-done)'}}/>
              </div>
              <div style={{fontSize:15, fontWeight:600, marginBottom:4}}>
                {isNew ? 'Welcome to Atlas!' : 'Welcome back!'}
              </div>
              <div style={{fontSize:13, color:'var(--ink-3)'}}>
                {isNew ? 'Setting up your first-time experience…' : 'Picking up where you left off…'}
              </div>
            </div>
          )}
        </Card>

        <div style={{textAlign:'center', marginTop:20, fontSize:11.5, color:'var(--ink-4)', lineHeight:1.6}}>
          By signing in you agree to the Enterprise AI Platform terms of use.<br/>
          Access is governed by your role in the company directory.
        </div>
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
};

window.Login = Login;
