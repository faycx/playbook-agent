// App shell: top bar, left nav, main content, right artifact drawer.

const NavItem = ({ active, icon, label, onClick, badge }) => (
  <button onClick={onClick} style={{
    display:'flex', alignItems:'center', gap: 10, width: '100%',
    padding: '7px 10px', borderRadius: 7, fontSize: 13.5,
    color: active ? 'var(--ink)' : 'var(--ink-2)',
    background: active ? 'var(--surface-3)' : 'transparent',
    fontWeight: active ? 500 : 400, textAlign:'left',
    transition:'background 120ms ease',
  }}
  onMouseEnter={(e) => { if(!active) e.currentTarget.style.background = 'var(--surface-2)'; }}
  onMouseLeave={(e) => { if(!active) e.currentTarget.style.background = 'transparent'; }}
  >
    <span style={{color:active ? 'var(--ink)' : 'var(--ink-3)', display:'inline-flex'}}>{icon}</span>
    <span style={{flex:1}}>{label}</span>
    {badge != null && (
      <span style={{
        fontSize: 10.5, color:'var(--ink-3)', fontFamily:'JetBrains Mono, monospace',
      }}>{badge}</span>
    )}
  </button>
);

const NavSection = ({ label, children }) => (
  <div style={{marginTop: 18}}>
    <div style={{fontSize:10.5, fontWeight:500, color:'var(--ink-4)', textTransform:'uppercase', letterSpacing:'0.08em', padding:'0 10px 6px'}}>{label}</div>
    {children}
  </div>
);

const TopBar = ({ project, screen, setScreen, onOpenCmd }) => (
  <div style={{
    height: 48, borderBottom: '1px solid var(--border)',
    display:'flex', alignItems:'center', gap: 12, padding: '0 16px',
    background: 'var(--surface)', flexShrink: 0,
  }}>
    <div style={{display:'flex', alignItems:'center', gap: 10}}>
      <span style={{color:'var(--accent)'}}><I.logo size={22}/></span>
      <div style={{fontWeight: 600, fontSize: 14}}>Atlas<span style={{color:'var(--ink-3)', fontWeight:400}}> · AI Playbook</span></div>
    </div>

    <div style={{ height: 18, width: 1, background:'var(--border)', margin: '0 4px' }}/>

    <div style={{display:'flex', alignItems:'center', gap: 4, fontSize:13, color:'var(--ink-3)'}}>
      <button onClick={() => setScreen('dashboard')} style={{color: screen === 'dashboard' ? 'var(--ink)' : 'var(--ink-3)'}}>Home</button>
      <span>/</span>
      <button style={{color:'var(--ink-2)'}}>Legal Operations</button>
      <span>/</span>
      <span style={{color:'var(--ink)', fontWeight: 500}}>{project.name}</span>
    </div>

    <div style={{flex:1}}/>

    <button onClick={onOpenCmd} style={{
      display:'flex', alignItems:'center', gap: 8,
      padding: '6px 10px', width: 260,
      background:'var(--surface-2)', border:'1px solid var(--border)',
      borderRadius: 8, color:'var(--ink-3)', fontSize: 12.5,
    }}>
      <I.search size={14}/> Search projects, artifacts, committees
      <span style={{flex:1}}/>
      <KBD>⌘K</KBD>
    </button>

    <button style={{color:'var(--ink-3)', padding: 6}}><I.bell size={18}/></button>
    <div style={{
      width: 28, height: 28, borderRadius: 999,
      background:'oklch(62% 0.1 40)', color:'white',
      display:'flex', alignItems:'center', justifyContent:'center',
      fontSize: 11.5, fontWeight: 600,
    }}>PS</div>
  </div>
);

const LeftNav = ({ screen, setScreen, project, setProjectId, role, setRole, userState, myProjects, onLogout }) => (
  <div style={{
    width: 240, flexShrink: 0, background: 'var(--surface-2)',
    borderRight: '1px solid var(--border)',
    padding: 10, display:'flex', flexDirection:'column', gap: 2, overflow:'auto',
  }}>
    <NavItem active={screen==='dashboard'} onClick={() => setScreen('dashboard')} icon={<I.home size={16}/>} label="Home"/>
    <NavItem active={screen==='playbook'}  onClick={() => setScreen('playbook')}  icon={<I.book size={16}/>}  label="Playbook"/>
    <NavItem active={screen==='governance'}onClick={() => setScreen('governance')}icon={<I.gov size={16}/>}   label="Governance & Advisory"/>

    {role === 'admin' && (
      <>
        <div style={{fontSize:10.5, fontWeight:500, color:'var(--ink-4)', textTransform:'uppercase', letterSpacing:'0.08em', padding:'14px 10px 4px'}}>Programme</div>
        <NavItem active={screen==='projects'}  onClick={() => setScreen('projects')}  icon={<I.folder size={16}/>} label="All projects" badge="13"/>
        <NavItem active={screen==='portfolio'} onClick={() => setScreen('portfolio')} icon={<I.portfolio size={16}/>} label="Platform view"/>
      </>
    )}

    {userState !== 'new' && role !== 'admin' && (
      <NavSection label="Your projects">
        {(myProjects || []).map(p => (
          <button key={p.id} onClick={() => { setProjectId(p.id); setScreen('workspace'); }} style={{
            display:'flex', flexDirection:'column', alignItems:'stretch',
            width:'100%', padding:'8px 10px', borderRadius:7, gap: 6,
            background: project.id === p.id && screen === 'workspace' ? 'var(--surface-3)' : 'transparent',
            textAlign:'left',
          }}
          onMouseEnter={(e) => { if(!(project.id === p.id && screen==='workspace')) e.currentTarget.style.background = 'var(--surface)'; }}
          onMouseLeave={(e) => { if(!(project.id === p.id && screen==='workspace')) e.currentTarget.style.background = 'transparent'; }}
          >
            <div style={{display:'flex', alignItems:'center', gap: 8}}>
              <Dot color={p.pendingCommittee ? 'var(--status-attention)' : p.stage === 'scale' ? 'var(--status-done)' : 'var(--accent)'} size={6}/>
              <div style={{fontSize: 13, fontWeight: 500, color:'var(--ink)', flex:1, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap'}}>{p.name}</div>
            </div>
            <div style={{display:'flex', alignItems:'center', gap: 6, fontSize: 11, color:'var(--ink-3)', paddingLeft: 14}}>
              <span style={{textTransform:'uppercase', letterSpacing:'0.05em', fontWeight:500, fontSize:10}}>{STAGES.find(s=>s.key===p.stage)?.short}</span>
              <span>·</span>
              <span>{p.lastTouched}</span>
            </div>
          </button>
        ))}
        <button onClick={() => setScreen('idea')} style={{
          display:'flex', alignItems:'center', gap:6, padding:'6px 10px',
          fontSize:12, color:'var(--accent-ink)', fontWeight:500, width:'100%', borderRadius:7,
        }}
        onMouseEnter={e => e.currentTarget.style.background='var(--surface)'}
        onMouseLeave={e => e.currentTarget.style.background='transparent'}
        >
          <I.plus size={13}/> Submit new idea to IMP
        </button>
      </NavSection>
    )}

    <div style={{flex:1}}/>

    {/* Admin role preview toggle — only shown to admins */}
    {role === 'admin' && (
      <>
        <div style={{padding:'8px 10px 4px', fontSize:10, color:'var(--ink-4)', textTransform:'uppercase', letterSpacing:'0.08em', fontWeight:500}}>View as</div>
        <div style={{display:'flex', gap:4, padding:'0 6px 6px'}}>
          <button onClick={() => setRole('contributor')} style={roleBtn(role === 'contributor')}>Contributor</button>
          <button onClick={() => setRole('admin')} style={roleBtn(role === 'admin')}>Admin</button>
        </div>
      </>
    )}
    <NavItem icon={<I.settings size={16}/>} label="Settings"/>
    {/* Logout */}
    <button onClick={onLogout} style={{
      display:'flex', alignItems:'center', gap:8, width:'100%', padding:'7px 10px',
      borderRadius:7, fontSize:12.5, color:'var(--ink-3)', textAlign:'left', marginBottom:2,
    }}
    onMouseEnter={e => e.currentTarget.style.color='var(--ink)'}
    onMouseLeave={e => e.currentTarget.style.color='var(--ink-3)'}
    >
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg>
      Sign out
    </button>
  </div>
);

const roleBtn = (active) => ({
  flex:1, padding:'5px 8px', fontSize: 11, fontWeight: 500,
  background: active ? 'var(--ink)' : 'var(--surface)',
  color: active ? 'white' : 'var(--ink-2)',
  border: `1px solid ${active ? 'var(--ink)' : 'var(--border)'}`,
  borderRadius: 5,
});

// Main shell wrapper
const Shell = ({ project, setProjectId, screen, setScreen, children, rightPanel, onOpenArtifact, openArtifact, role, setRole, userState, myProjects, onLogout }) => {
  const [cmdOpen, setCmdOpen] = React.useState(false);
  React.useEffect(() => {
    const h = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') { e.preventDefault(); setCmdOpen(x => !x); }
      if (e.key === 'Escape') setCmdOpen(false);
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, []);

  return (
    <div style={{display:'flex', flexDirection:'column', height:'100vh', overflow:'hidden'}}>
      <TopBar project={project} screen={screen} setScreen={setScreen} onOpenCmd={() => setCmdOpen(true)}/>
      <div style={{flex:1, display:'flex', overflow:'hidden'}}>
        <LeftNav screen={screen} setScreen={setScreen} project={project} setProjectId={setProjectId} role={role} setRole={setRole} userState={userState} myProjects={myProjects} onLogout={onLogout}/>
        <div style={{flex:1, display:'flex', overflow:'hidden'}}>
          <div style={{flex:1, overflow:'auto', position:'relative'}}>{children}</div>
          {rightPanel && (
            <div style={{
              width: openArtifact ? 420 : 340, flexShrink:0,
              borderLeft:'1px solid var(--border)', background:'var(--surface)',
              display:'flex', flexDirection:'column', overflow:'hidden',
              transition:'width 200ms ease',
            }}>
              {rightPanel}
            </div>
          )}
        </div>
      </div>
      {cmdOpen && <CommandPalette onClose={() => setCmdOpen(false)} setScreen={setScreen} setProjectId={setProjectId}/>}
    </div>
  );
};

const CommandPalette = ({ onClose, setScreen, setProjectId }) => (
  <div onClick={onClose} style={{
    position:'fixed', inset:0, background:'oklch(20% 0.01 80 / 0.25)',
    display:'flex', alignItems:'flex-start', justifyContent:'center',
    paddingTop: '12vh', zIndex: 40, backdropFilter:'blur(2px)',
  }}>
    <div onClick={(e) => e.stopPropagation()} style={{
      width: 540, background:'var(--surface)', borderRadius: 12,
      border:'1px solid var(--border-2)', boxShadow: '0 20px 60px -20px oklch(20% 0.01 80 / 0.25)',
      overflow:'hidden',
    }}>
      <div style={{display:'flex', alignItems:'center', gap: 10, padding: '14px 16px', borderBottom:'1px solid var(--border)'}}>
        <I.search size={16}/>
        <input autoFocus placeholder="Search…" style={{flex:1, border:'none', outline:'none', fontSize: 14, background:'transparent'}}/>
        <KBD>Esc</KBD>
      </div>
      <div style={{padding: 8, maxHeight: 360, overflow:'auto'}}>
        {[
          { icon: <I.home size={16}/>,      label:'Go to Home',         action: () => { setScreen('dashboard'); onClose(); } },
          { icon: <I.spark size={16}/>,     label:'New big idea',       action: () => { setScreen('idea'); onClose(); } },
          { icon: <I.portfolio size={16}/>, label:'Open Portfolio',     action: () => { setScreen('portfolio'); onClose(); } },
          { icon: <I.gov size={16}/>,       label:'Governance routing', action: () => { setScreen('governance'); onClose(); } },
          { icon: <I.folder size={16}/>,    label:'Contract Review Copilot', action: () => { setProjectId('contract-copilot'); setScreen('workspace'); onClose(); } },
        ].map((c, i) => (
          <button key={i} onClick={c.action} style={{
            display:'flex', alignItems:'center', gap: 10, width:'100%',
            padding:'9px 10px', borderRadius: 7, color:'var(--ink-2)', fontSize: 13.5,
            textAlign:'left',
          }}
          onMouseEnter={(e)=>{e.currentTarget.style.background='var(--surface-2)'}}
          onMouseLeave={(e)=>{e.currentTarget.style.background='transparent'}}
          >
            <span style={{color:'var(--ink-3)'}}>{c.icon}</span>{c.label}
          </button>
        ))}
      </div>
    </div>
  </div>
);

Object.assign(window, { Shell });
