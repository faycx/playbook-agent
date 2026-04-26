// Reusable primitives: badges, cards, buttons, citation chips.

const Badge = ({ tone = 'neutral', children, size = 'md' }) => {
  const tones = {
    neutral:   { bg: 'var(--surface-3)',              color: 'var(--ink-2)',              border: 'var(--border)' },
    accent:    { bg: 'var(--accent-soft)',             color: 'var(--accent-ink)',         border: '#ff4e0033' },
    ok:        { bg: 'var(--status-done-soft)',        color: 'var(--status-done)',        border: '#1a8a4a33' },
    warn:      { bg: 'var(--status-hold-soft)',        color: 'var(--status-hold)',        border: '#d4860a33' },
    danger:    { bg: 'var(--status-attention-soft)',   color: 'var(--status-attention)',   border: '#e0202033' },
    blue:      { bg: 'var(--blue-soft)',               color: 'var(--blue-ink)',           border: '#a5bff533' },
    pink:      { bg: 'var(--pink-soft)',               color: 'var(--pink-ink)',           border: '#eda8d133' },
  }[tone] || { bg: 'var(--surface-3)', color: 'var(--ink-2)', border: 'var(--border)' };
  const pad = size === 'sm' ? '2px 7px' : '3px 9px';
  const fs  = size === 'sm' ? 11 : 12;
  return (
    <span style={{
      display:'inline-flex', alignItems:'center', gap:6,
      background: tones.bg, color: tones.color,
      border: `1px solid ${tones.border}`,
      padding: pad, borderRadius: 999,
      fontSize: fs, fontWeight: 500, whiteSpace:'nowrap', lineHeight: 1,
    }}>{children}</span>
  );
};

const Dot = ({ color = 'var(--ink-3)', size = 6 }) => (
  <span style={{ display:'inline-block', width:size, height:size, borderRadius:999, background:color }} />
);

const Button = ({ variant = 'primary', size = 'md', icon, iconRight, children, onClick, disabled, style }) => {
  const base = {
    display:'inline-flex', alignItems:'center', gap: 6,
    padding: size === 'sm' ? '6px 10px' : size === 'lg' ? '10px 16px' : '8px 12px',
    fontSize: size === 'sm' ? 12.5 : 13.5, fontWeight: 500,
    borderRadius: 8, cursor: disabled ? 'not-allowed' : 'pointer',
    border: '1px solid transparent', transition: 'all 120ms ease',
    opacity: disabled ? 0.5 : 1, lineHeight: 1.2,
  };
  const variants = {
    primary:  { background:'var(--ink)', color:'var(--surface)', borderColor:'var(--ink)' },
    secondary:{ background:'var(--surface)', color:'var(--ink)', borderColor:'var(--border-2)' },
    ghost:    { background:'transparent', color:'var(--ink-2)', borderColor:'transparent' },
    accent:   { background:'var(--accent)', color:'white', borderColor:'var(--accent)' },
    soft:     { background:'var(--accent-soft)', color:'var(--accent-ink)', borderColor:'transparent' },
    danger:   { background:'var(--danger-soft)', color:'oklch(38% 0.14 28)', borderColor:'transparent' },
  };
  return (
    <button onClick={onClick} disabled={disabled} style={{ ...base, ...variants[variant], ...style }}>
      {icon}{children}{iconRight}
    </button>
  );
};

const Card = ({ children, style, padding = 16, onClick, interactive }) => (
  <div onClick={onClick} style={{
    background:'var(--surface)', border:'1px solid var(--border)',
    borderRadius: 12, padding, cursor: interactive ? 'pointer' : 'default',
    transition: 'border-color 120ms ease, background 120ms ease',
    ...style,
  }}
  onMouseEnter={(e) => { if(interactive) e.currentTarget.style.borderColor = 'var(--border-2)'; }}
  onMouseLeave={(e) => { if(interactive) e.currentTarget.style.borderColor = 'var(--border)'; }}
  >{children}</div>
);

const Divider = ({ style }) => <div style={{ height:1, background:'var(--border)', ...style }} />;

const CitationChip = ({ artifact, onClick, size = 'md' }) => {
  const small = size === 'sm';
  return (
    <button onClick={onClick} style={{
      display:'inline-flex', alignItems:'center', gap: 6,
      padding: small ? '2px 7px' : '3px 9px',
      background: 'var(--surface-2)', border: '1px solid var(--border)',
      borderRadius: 6, fontSize: small ? 11 : 12, color:'var(--ink-2)',
      fontFamily: 'JetBrains Mono, monospace', letterSpacing: 0,
      transition: 'all 120ms ease',
    }}
    onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color='var(--accent-ink)'; }}
    onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color='var(--ink-2)'; }}
    title={artifact.title}
    >
      <span style={{color:'var(--ink-3)'}}>§</span>{artifact.section.replace('§','').trim()} <span style={{color:'var(--ink-4)'}}>·</span> pg.{artifact.slide}
    </button>
  );
};

const StageRisk = ({ tier }) => {
  const tone = tier === 'High' ? 'danger' : tier === 'Low' ? 'ok' : tier === 'Restricted' ? 'danger' : 'warn';
  return <Badge tone={tone} size="sm">{tier} risk</Badge>;
};

const StatusDot = ({ status, label, size = 'md' }) => {
  const map = {
    done:      { color: 'var(--status-done)',      bg: 'var(--status-done-soft)',      label: label || 'Done' },
    compliant: { color: 'var(--status-done)',      bg: 'var(--status-done-soft)',      label: label || 'Compliant' },
    attention: { color: 'var(--status-attention)', bg: 'var(--status-attention-soft)', label: label || 'Needs attention' },
    blocked:   { color: 'var(--status-attention)', bg: 'var(--status-attention-soft)', label: label || 'Blocked' },
    hold:      { color: 'var(--status-hold)',      bg: 'var(--status-hold-soft)',      label: label || 'On hold' },
    inprogress:{ color: 'var(--accent)',           bg: 'var(--accent-soft)',           label: label || 'In progress' },
    todo:      { color: 'var(--ink-4)',            bg: 'var(--surface-3)',             label: label || 'Not started' },
  }[status] || { color: 'var(--ink-4)', bg: 'var(--surface-3)', label: label || status };
  const dim = size === 'sm' ? 6 : 8;
  return (
    <span style={{ display:'inline-flex', alignItems:'center', gap: 5 }}>
      <span style={{ width: dim, height: dim, borderRadius: 999, background: map.color, flexShrink: 0 }}/>
      {map.label && <span style={{ fontSize: size === 'sm' ? 11 : 12, color: map.color, fontWeight: 500 }}>{map.label}</span>}
    </span>
  );
};

const StatusBadge = ({ status }) => {
  const map = {
    done:       { tone: 'ok',      label: '✓ Done' },
    compliant:  { tone: 'ok',      label: '✓ Compliant' },
    attention:  { tone: 'danger',  label: '! Needs attention' },
    blocked:    { tone: 'danger',  label: '✕ Blocked' },
    hold:       { tone: 'warn',    label: '⏸ On hold' },
    inprogress: { tone: 'accent',  label: '→ In progress' },
    todo:       { tone: 'neutral', label: 'Not started' },
  }[status] || { tone: 'neutral', label: status };
  return <Badge tone={map.tone} size="sm">{map.label}</Badge>;
};

const Progress = ({ value = 0, tone = 'ink' }) => (
  <div style={{ height: 4, background:'var(--surface-3)', borderRadius: 999, overflow:'hidden' }}>
    <div style={{
      height: '100%', width: `${value * 100}%`,
      background: tone === 'accent' ? 'var(--accent)' : 'var(--ink)',
      transition: 'width 300ms ease',
    }}/>
  </div>
);

const StagePips = ({ current, size = 'md' }) => {
  const idx = STAGES.findIndex(s => s.key === current);
  const dim = size === 'sm' ? 6 : 8;
  return (
    <div style={{display:'flex', gap: 4, alignItems:'center'}}>
      {STAGES.map((s, i) => (
        <div key={s.key} style={{
          width: i === idx ? dim*3 : dim, height: dim, borderRadius: 999,
          background: i <= idx ? 'var(--ink)' : 'var(--border-2)',
          transition: 'all 200ms ease',
        }}/>
      ))}
    </div>
  );
};

const KBD = ({ children }) => (
  <span style={{
    display:'inline-flex', alignItems:'center', justifyContent:'center',
    minWidth: 18, height: 18, padding: '0 5px', fontSize: 10.5,
    fontFamily:'JetBrains Mono, monospace',
    background:'var(--surface-2)', border:'1px solid var(--border)',
    borderRadius: 4, color:'var(--ink-3)',
  }}>{children}</span>
);

const CommitteeChip = ({ committee, pending, onClick }) => (
  <button onClick={onClick} style={{
    display:'inline-flex', alignItems:'center', gap: 6,
    padding:'4px 8px 4px 4px',
    background: pending ? 'var(--warn-soft)' : 'var(--surface-2)',
    border: `1px solid ${pending ? 'color-mix(in oklch, var(--warn) 35%, transparent)' : 'var(--border)'}`,
    borderRadius: 999, fontSize: 12, color:'var(--ink-2)', cursor:'pointer',
  }}>
    <span style={{
      width: 18, height: 18, borderRadius: 999,
      background: pending ? 'var(--warn)' : 'var(--ink-4)',
      color: 'white', fontSize: 10, fontWeight: 600,
      display:'inline-flex', alignItems:'center', justifyContent:'center',
    }}>{committee.name.split(' ').map(w => w[0]).join('').slice(0,2)}</span>
    {committee.name}
  </button>
);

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

Object.assign(window, { Badge, Dot, Button, Card, Divider, CitationChip, StageRisk, Progress, StagePips, KBD, CommitteeChip, StatusDot, StatusBadge, SectionHeader });
