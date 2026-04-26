// Tweaks panel — shown when host activates edit mode.

const TweaksPanel = ({ tweaks, setTweak, userState, setUserState, role, setRole, onClose }) => (
  <div style={{
    position:'fixed', bottom: 16, right: 16, width: 300,
    background:'var(--surface)', border:'1px solid var(--border-2)',
    borderRadius: 12, padding: 14, zIndex: 50,
    boxShadow: '0 10px 40px -10px oklch(20% 0.01 80 / 0.2)',
  }}>
    <div style={{display:'flex', alignItems:'center', gap: 8, marginBottom: 12}}>
      <I.settings size={14}/>
      <div style={{fontSize: 13, fontWeight: 600}}>Tweaks</div>
      <div style={{flex:1}}/>
      <button onClick={onClose} style={{color:'var(--ink-3)'}}><I.close size={14}/></button>
    </div>

    <TweakRow label="User state">
      <SegControl options={['new','returning']} value={userState} onChange={setUserState}/>
    </TweakRow>

    <TweakRow label="Role">
      <SegControl options={['contributor','admin']} value={role} onChange={setRole}/>
    </TweakRow>

    <TweakRow label="Density">
      <SegControl options={['comfortable','compact']} value={tweaks.density} onChange={v => setTweak('density', v)}/>
    </TweakRow>

    <TweakRow label="Agent tone">
      <SegControl options={['concise','coaching','formal']} value={tweaks.agentTone} onChange={v => setTweak('agentTone', v)}/>
    </TweakRow>

    <TweakRow label="Show citations">
      <Toggle value={tweaks.showCitations} onChange={v => setTweak('showCitations', v)}/>
    </TweakRow>

    <TweakRow label="Start on">
      <SegControl options={['dashboard','idea','workspace','form','governance','portfolio']} value={tweaks.initialScreen} onChange={v => setTweak('initialScreen', v)} small/>
    </TweakRow>
  </div>
);

const TweakRow = ({ label, children }) => (
  <div style={{marginBottom: 10}}>
    <div style={{fontSize: 11, color:'var(--ink-3)', textTransform:'uppercase', letterSpacing:'0.05em', fontWeight: 500, marginBottom: 6}}>{label}</div>
    <div style={{display:'flex', alignItems:'center', gap: 8}}>{children}</div>
  </div>
);

const SegControl = ({ options, value, onChange, small }) => (
  <div style={{display:'flex', flexWrap:'wrap', gap: 2, padding: 2, background:'var(--surface-2)', border:'1px solid var(--border)', borderRadius: 6, flex:1}}>
    {options.map(o => (
      <button key={o} onClick={() => onChange(o)} style={{
        padding: small ? '3px 6px' : '5px 9px', fontSize: small ? 10.5 : 11.5,
        background: value === o ? 'var(--surface)' : 'transparent',
        color: value === o ? 'var(--ink)' : 'var(--ink-3)',
        borderRadius: 4, fontWeight: value === o ? 500 : 400, textTransform:'capitalize',
      }}>{o}</button>
    ))}
  </div>
);

const Toggle = ({ value, onChange }) => (
  <button onClick={() => onChange(!value)} style={{
    width: 32, height: 18, borderRadius: 999, background: value ? 'var(--ink)' : 'var(--border-2)',
    position:'relative', transition:'background 120ms ease',
  }}>
    <span style={{
      position:'absolute', top: 2, left: value ? 16 : 2,
      width: 14, height: 14, borderRadius: 999, background:'white',
      transition: 'left 120ms ease',
    }}/>
  </button>
);

Object.assign(window, { TweaksPanel });
