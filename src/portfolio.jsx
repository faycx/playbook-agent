// Portfolio view — helicopter view of the platform itself.
// NOT the list of projects (that's the Projects screen).
// This is for program owners to see: adoption, user experience, stage funnel,
// playbook usage, committee throughput, collaboration wins.

const Portfolio = ({ setScreen }) => {
  const [range, setRange] = React.useState('30d');
  const [segment, setSegment] = React.useState('all');

  return (
    <div style={{maxWidth: 1200, margin:'0 auto', padding:'28px 32px 80px'}}>
      {/* Header */}
      <div style={{display:'flex', alignItems:'flex-end', marginBottom: 6}}>
        <div style={{flex:1}}>
          <div style={{fontSize: 11, color:'var(--ink-3)', textTransform:'uppercase', letterSpacing:'0.09em', fontWeight:500, marginBottom: 6}}>
            Portfolio · Platform view
          </div>
          <h1 className="serif" style={{margin:'0 0 6px', fontSize: 34, fontWeight: 400, letterSpacing:'-0.012em'}}>
            How the playbook is being used
          </h1>
          <div style={{color:'var(--ink-2)', fontSize: 14, maxWidth: 680}}>
            A helicopter view of Atlas adoption across the enterprise. Who's using it, where they are in the playbook, and where they're getting stuck.
          </div>
        </div>
        <div style={{display:'flex', gap: 6}}>
          {['7d','30d','90d','YTD'].map(r => (
            <button key={r} onClick={() => setRange(r)} style={rangeBtn(range === r)}>{r}</button>
          ))}
        </div>
      </div>

      <Divider style={{margin:'24px 0'}}/>

      {/* Big numbers row */}
      <div style={{display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap: 1, background:'var(--border)', border:'1px solid var(--border)', borderRadius: 12, overflow:'hidden', marginBottom: 32}}>
        <BigStat label="Active users" value="847" delta="+12%" sub="of 2,100 licensed" tone="orange" chart={
          <Sparkline values={[20,24,22,28,30,29,34,38,42,48,52,58]} color="var(--accent)"/>
        }/>
        <BigStat label="Projects in flight" value="13" delta="+3" sub="across 4 stages" tone="blue" chart={
          <Sparkline values={[6,7,7,8,9,9,10,10,11,12,12,13]} color="var(--blue-ink)"/>
        }/>
        <BigStat label="Avg. time-to-intake" value="4.2d" delta="−38%" sub="vs. pre-Atlas" tone="pink" chart={
          <Sparkline values={[12,11,10,9,8.5,7,6,6.2,5.5,5,4.6,4.2]} color="var(--pink-ink)"/>
        }/>
        <BigStat label="Collab. wins" value="7" delta="new" sub="projects joined vs. duplicated" tone="red" chart={
          <Sparkline values={[0,0,1,1,2,3,3,4,4,5,6,7]} color="var(--red-ink)"/>
        }/>
      </div>

      {/* User experience breakdown — the thing the user asked for */}
      <div style={{display:'grid', gridTemplateColumns:'1.3fr 1fr', gap: 24, marginBottom: 32}}>
        <div>
          <SectionHeader title="Who's on the platform" action={{label:'By BU', onClick:()=>{}}}/>
          <Card padding={20}>
            <div style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap: 18, marginBottom: 20}}>
              <UserSegment label="First-time" value="312" pct={37} color="var(--accent)" desc="Arrived in the last 30 days"/>
              <UserSegment label="Returning" value="489" pct={58} color="var(--blue)"   desc="2+ sessions, active projects"/>
              <UserSegment label="Power users" value="46" pct={5}  color="var(--pink)"  desc="Guiding others, 10+ sessions"/>
            </div>

            {/* Stacked bar */}
            <div style={{height: 10, borderRadius: 999, overflow:'hidden', display:'flex', marginBottom: 8}}>
              <div style={{width:'37%', background:'var(--accent)'}}/>
              <div style={{width:'58%', background:'var(--blue)'}}/>
              <div style={{width:'5%',  background:'var(--pink)'}}/>
            </div>
            <div style={{fontSize: 11, color:'var(--ink-3)'}}>847 active users · last 30 days</div>

            <Divider style={{margin:'20px 0'}}/>

            {/* First-time experience funnel */}
            <div style={{fontSize: 12, fontWeight: 600, marginBottom: 12}}>First-time user journey</div>
            <Funnel steps={[
              { label:'Logged in via SSO',          count: 312, pct: 1.00 },
              { label:'Viewed playbook or home',    count: 289, pct: 0.93 },
              { label:'Started a new idea',          count: 178, pct: 0.57 },
              { label:'Completed idea shaping',     count: 124, pct: 0.40 },
              { label:'Submitted to intake',         count: 86,  pct: 0.28 },
            ]}/>

            <div style={{marginTop: 14, padding: 12, background:'var(--accent-soft)', borderRadius: 8, display:'flex', gap: 10, alignItems:'flex-start'}}>
              <I.sparkle size={13} style={{color:'var(--accent-ink)', marginTop: 2, flexShrink:0}}/>
              <div style={{fontSize: 12.5, color:'var(--accent-ink)', lineHeight:1.5}}>
                <strong>Atlas noticed</strong> a 17-point drop between "started an idea" and "completed shaping". The common drop-off is at step 3 — <em>value metric</em>. Consider adding an example metric library.
              </div>
            </div>
          </Card>
        </div>

        <div>
          <SectionHeader title="Stage gate funnel" action={{label:'View projects', onClick: () => setScreen('projects')}}/>
          <Card padding={20}>
            <StageFunnel/>
          </Card>

          <div style={{marginTop: 20}}>
            <SectionHeader title="Average time per stage"/>
            <Card padding={16}>
              {[
                { stage:'Big Idea → POC',   days: 14, target: 21 },
                { stage:'POC → MVP',        days: 45, target: 60 },
                { stage:'MVP → Scale',      days: 82, target: 90 },
              ].map((s, i, arr) => (
                <div key={i} style={{padding:'10px 0', borderBottom: i < arr.length-1 ? '1px solid var(--border)' : 'none'}}>
                  <div style={{display:'flex', alignItems:'baseline', justifyContent:'space-between', marginBottom: 6}}>
                    <div style={{fontSize: 13, fontWeight: 500}}>{s.stage}</div>
                    <div style={{display:'flex', alignItems:'baseline', gap: 4}}>
                      <span style={{fontFamily:'JetBrains Mono, monospace', fontSize: 14, fontWeight: 600}}>{s.days}d</span>
                      <span style={{fontSize: 11, color:'var(--ink-3)'}}>/ {s.target}d target</span>
                    </div>
                  </div>
                  <div style={{height: 4, background:'var(--surface-3)', borderRadius: 999, overflow:'hidden', position:'relative'}}>
                    <div style={{position:'absolute', left: `${s.target / 100 * 100}%`, top:-2, width: 1, height: 8, background:'var(--ink-3)'}}/>
                    <div style={{height:'100%', width:`${s.days / 100 * 100}%`, background: s.days <= s.target ? 'var(--blue)' : 'var(--accent)'}}/>
                  </div>
                </div>
              ))}
            </Card>
          </div>
        </div>
      </div>

      {/* Playbook usage + governance throughput */}
      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap: 24, marginBottom: 32}}>
        <div>
          <SectionHeader title="Most-viewed playbook sections" action={{label:'Open playbook', onClick: () => setScreen('playbook')}}/>
          <Card padding={0}>
            {[
              { sec:'§7',  title:'Data & model feasibility check',  views: 428, trend: 'up' },
              { sec:'§12', title:'Initial risk tiering rubric',      views: 312, trend: 'up' },
              { sec:'§3',  title:'Value hypothesis canvas',          views: 297, trend: 'flat' },
              { sec:'§18', title:'Intake submission checklist',      views: 241, trend: 'up' },
              { sec:'POC §3', title:'Technical design review',       views: 188, trend: 'down' },
              { sec:'Gov §2', title:'Committee routing matrix',      views: 164, trend: 'up' },
            ].map((row, i, arr) => (
              <div key={i} style={{display:'flex', alignItems:'center', gap: 12, padding: '12px 16px', borderBottom: i < arr.length-1 ? '1px solid var(--border)' : 'none'}}>
                <span className="mono" style={{fontSize: 10.5, color:'var(--ink-3)', width: 44, flexShrink:0}}>{row.sec}</span>
                <div style={{flex:1, fontSize: 13, color:'var(--ink)'}}>{row.title}</div>
                <div style={{width: 120, height: 6, background:'var(--surface-3)', borderRadius: 999, overflow:'hidden'}}>
                  <div style={{height:'100%', width:`${row.views / 500 * 100}%`, background: i === 0 ? 'var(--accent)' : 'var(--ink-2)'}}/>
                </div>
                <div style={{fontFamily:'JetBrains Mono, monospace', fontSize: 12, width: 40, textAlign:'right', color:'var(--ink-2)'}}>{row.views}</div>
                <TrendArrow dir={row.trend}/>
              </div>
            ))}
          </Card>
        </div>

        <div>
          <SectionHeader title="Committee throughput" action={{label:'Governance', onClick: () => setScreen('governance')}}/>
          <Card padding={0}>
            {COMMITTEES.slice(0, 6).map((c, i, arr) => {
              const reviewed = [14, 9, 22, 11, 18, 6][i];
              const pending  = [3, 7, 1, 4, 2, 5][i];
              const sla      = [95, 72, 100, 88, 92, 64][i];
              const slaColor = sla >= 90 ? 'var(--blue)' : sla >= 75 ? 'var(--accent)' : 'var(--red)';
              return (
                <div key={c.key} style={{display:'flex', alignItems:'center', gap: 14, padding: '12px 16px', borderBottom: i < arr.length-1 ? '1px solid var(--border)' : 'none'}}>
                  <div style={{width: 28, height: 28, borderRadius: 6, background:'var(--surface-3)', color:'var(--ink-2)', fontSize: 10.5, fontWeight: 600, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0}}>
                    {c.name.split(' ').map(w => w[0]).join('').slice(0,2)}
                  </div>
                  <div style={{flex:1, minWidth:0}}>
                    <div style={{fontSize: 13, fontWeight: 500, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap'}}>{c.name}</div>
                    <div style={{fontSize: 11, color:'var(--ink-3)', marginTop: 2}}>
                      {reviewed} reviewed · {pending} pending
                    </div>
                  </div>
                  <div style={{textAlign:'right', flexShrink:0}}>
                    <div style={{fontFamily:'JetBrains Mono, monospace', fontSize: 14, fontWeight: 600, color: slaColor}}>{sla}%</div>
                    <div style={{fontSize: 10, color:'var(--ink-4)', textTransform:'uppercase', letterSpacing:'0.05em'}}>on-SLA</div>
                  </div>
                </div>
              );
            })}
          </Card>
        </div>
      </div>

      {/* Adoption by BU */}
      <div>
        <SectionHeader title="Adoption by business unit"/>
        <Card padding={20}>
          <div style={{display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap: 16}}>
            {[
              { bu:'Legal Operations', users: 48, projects: 3, growth: '+24%' },
              { bu:'Claims',           users: 71, projects: 2, growth: '+18%' },
              { bu:'HR',               users: 132, projects: 2, growth: '+9%' },
              { bu:'Risk',             users: 86, projects: 4, growth: '+31%' },
              { bu:'Marketing',        users: 58, projects: 1, growth: '+42%' },
              { bu:'Engineering',      users: 184, projects: 1, growth: '+6%' },
              { bu:'IT',               users: 94, projects: 1, growth: '+12%' },
              { bu:'Procurement',      users: 34, projects: 1, growth: '+55%' },
            ].map(b => (
              <div key={b.bu} style={{padding:'14px 16px', background:'var(--surface-2)', border:'1px solid var(--border)', borderRadius: 10}}>
                <div style={{fontSize: 12, color:'var(--ink-3)', marginBottom: 4}}>{b.bu}</div>
                <div style={{display:'flex', alignItems:'baseline', gap: 8, marginBottom: 6}}>
                  <div className="serif" style={{fontSize: 26, fontWeight: 400, lineHeight: 1}}>{b.users}</div>
                  <div style={{fontSize: 11, color:'var(--blue-ink)', fontWeight: 500}}>{b.growth}</div>
                </div>
                <div style={{fontSize: 11, color:'var(--ink-3)'}}>users · {b.projects} projects</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

const rangeBtn = (active) => ({
  padding:'5px 10px', fontSize: 12, fontWeight: 500,
  background: active ? 'var(--ink)' : 'var(--surface)',
  color: active ? 'white' : 'var(--ink-2)',
  border: `1px solid ${active ? 'var(--ink)' : 'var(--border)'}`,
  borderRadius: 6,
});

const BigStat = ({ label, value, delta, sub, chart, tone }) => {
  const toneColor = {
    orange: 'var(--accent)',
    blue:   'var(--blue-ink)',
    pink:   'var(--pink-ink)',
    red:    'var(--red-ink)',
  }[tone];
  return (
    <div style={{background:'var(--surface)', padding:'20px 22px', display:'flex', flexDirection:'column', gap: 6}}>
      <div style={{fontSize: 11.5, color:'var(--ink-3)', textTransform:'uppercase', letterSpacing:'0.08em', fontWeight: 500}}>{label}</div>
      <div style={{display:'flex', alignItems:'flex-end', gap: 8}}>
        <div className="serif" style={{fontSize: 44, fontWeight: 400, lineHeight: 1, letterSpacing:'-0.02em'}}>{value}</div>
        <div style={{fontSize: 12, color: toneColor, fontWeight: 600, marginBottom: 6, fontFamily:'JetBrains Mono, monospace'}}>{delta}</div>
      </div>
      <div style={{fontSize: 12, color:'var(--ink-3)'}}>{sub}</div>
      <div style={{marginTop: 'auto', paddingTop: 10}}>{chart}</div>
    </div>
  );
};

const Sparkline = ({ values, color }) => {
  const max = Math.max(...values), min = Math.min(...values);
  const w = 100, h = 28;
  const pts = values.map((v, i) => {
    const x = (i / (values.length - 1)) * w;
    const y = h - ((v - min) / Math.max(1, max - min)) * h;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');
  const area = `0,${h} ${pts} ${w},${h}`;
  return (
    <svg width="100%" height="30" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" style={{display:'block'}}>
      <polygon points={area} fill={color} opacity={0.12}/>
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.4" strokeLinejoin="round" vectorEffect="non-scaling-stroke"/>
    </svg>
  );
};

const UserSegment = ({ label, value, pct, color, desc }) => (
  <div>
    <div style={{display:'flex', alignItems:'center', gap: 6, marginBottom: 4}}>
      <Dot color={color} size={7}/>
      <div style={{fontSize: 11.5, color:'var(--ink-3)', textTransform:'uppercase', letterSpacing:'0.06em', fontWeight:500}}>{label}</div>
    </div>
    <div style={{display:'flex', alignItems:'baseline', gap: 6, marginBottom: 2}}>
      <div className="serif" style={{fontSize: 30, fontWeight: 400, lineHeight: 1}}>{value}</div>
      <div style={{fontSize: 12, color:'var(--ink-3)'}}>{pct}%</div>
    </div>
    <div style={{fontSize: 11.5, color:'var(--ink-3)', lineHeight: 1.4}}>{desc}</div>
  </div>
);

const Funnel = ({ steps }) => {
  const max = steps[0].count;
  return (
    <div style={{display:'flex', flexDirection:'column', gap: 4}}>
      {steps.map((s, i) => {
        const drop = i > 0 ? Math.round((1 - s.count / steps[i-1].count) * 100) : 0;
        return (
          <div key={i}>
            <div style={{display:'flex', alignItems:'center', gap: 10, marginBottom: 2}}>
              <div style={{fontSize: 12, color:'var(--ink-2)', flex:1}}>{s.label}</div>
              <div style={{fontFamily:'JetBrains Mono, monospace', fontSize: 12, fontWeight: 500, color:'var(--ink)'}}>{s.count}</div>
              <div style={{fontSize: 11, color:'var(--ink-3)', width: 34, textAlign:'right'}}>{Math.round(s.pct * 100)}%</div>
            </div>
            <div style={{height: 8, background:'var(--surface-3)', borderRadius: 3, overflow:'hidden'}}>
              <div style={{height:'100%', width: `${(s.count / max) * 100}%`, background: i === 0 ? 'var(--ink)' : i < 3 ? 'var(--accent)' : 'var(--pink)'}}/>
            </div>
            {i > 0 && drop > 10 && (
              <div style={{fontSize: 10.5, color:'var(--red-ink)', marginTop: 2, fontFamily:'JetBrains Mono, monospace'}}>
                −{drop}% drop
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

const StageFunnel = () => {
  const stages = [
    { key:'idea',  name:'Big Idea', count: 24, color:'var(--ink)' },
    { key:'poc',   name:'POC',      count: 8,  color:'var(--accent)' },
    { key:'mvp',   name:'MVP',      count: 4,  color:'var(--blue)' },
    { key:'scale', name:'Scale',    count: 2,  color:'var(--pink)' },
  ];
  const max = stages[0].count;
  return (
    <div style={{display:'flex', flexDirection:'column', gap: 14}}>
      {stages.map((s, i) => (
        <div key={s.key}>
          <div style={{display:'flex', alignItems:'baseline', justifyContent:'space-between', marginBottom: 6}}>
            <div style={{display:'flex', alignItems:'center', gap: 8}}>
              <Dot color={s.color} size={8}/>
              <div style={{fontSize: 13, fontWeight: 500}}>{s.name}</div>
            </div>
            <div style={{display:'flex', alignItems:'baseline', gap: 6}}>
              <span className="serif" style={{fontSize: 22, fontWeight: 400, lineHeight: 1}}>{s.count}</span>
              <span style={{fontSize: 11, color:'var(--ink-3)'}}>projects</span>
            </div>
          </div>
          <div style={{height: 14, background:'var(--surface-3)', borderRadius: 3, overflow:'hidden'}}>
            <div style={{height:'100%', width:`${(s.count / max) * 100}%`, background: s.color}}/>
          </div>
        </div>
      ))}
      <Divider style={{margin:'4px 0'}}/>
      <div style={{fontSize: 12, color:'var(--ink-3)', lineHeight:1.5}}>
        <strong style={{color:'var(--ink-2)'}}>67% conversion</strong> Idea → POC · <strong style={{color:'var(--ink-2)'}}>50%</strong> POC → MVP · <strong style={{color:'var(--ink-2)'}}>50%</strong> MVP → Scale
      </div>
    </div>
  );
};

const TrendArrow = ({ dir }) => {
  const color = dir === 'up' ? 'var(--blue-ink)' : dir === 'down' ? 'var(--red-ink)' : 'var(--ink-4)';
  const rot = dir === 'up' ? -45 : dir === 'down' ? 45 : 0;
  return (
    <div style={{width: 14, color, display:'flex', justifyContent:'center'}}>
      {dir === 'flat' ? (
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M2 6h8"/></svg>
      ) : (
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" style={{transform:`rotate(${rot}deg)`}}><path d="M2 6h8M7 3l3 3-3 3"/></svg>
      )}
    </div>
  );
};

window.Portfolio = Portfolio;
