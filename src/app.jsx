// Root app — screen routing + role + user state + login.

const App = () => {
  const [tweaks, setTweaks] = React.useState(window.__TWEAKS__);
  const [projectId, setProjectId] = React.useState('contract-copilot');
  const [role, setRole] = React.useState(() => localStorage.getItem('atlas.role') || 'contributor');
  const [userState, setUserState] = React.useState(() => localStorage.getItem('atlas.userState') || 'login');
  const [userName, setUserName] = React.useState(() => localStorage.getItem('atlas.userName') || 'Priya Shah');
  const [screen, setScreen] = React.useState(() => localStorage.getItem('atlas.screen') || 'dashboard');
  const [tweaksOpen, setTweaksOpen] = React.useState(false);

  React.useEffect(() => { localStorage.setItem('atlas.screen', screen); }, [screen]);
  React.useEffect(() => { localStorage.setItem('atlas.role', role); }, [role]);
  React.useEffect(() => { localStorage.setItem('atlas.userState', userState); }, [userState]);
  React.useEffect(() => { localStorage.setItem('atlas.userName', userName); }, [userName]);

  React.useEffect(() => {
    if (role !== 'admin' && (screen === 'projects' || screen === 'portfolio')) setScreen('dashboard');
  }, [role]);

  // Edit mode protocol
  React.useEffect(() => {
    const handler = (e) => {
      if (!e.data) return;
      if (e.data.type === '__activate_edit_mode') setTweaksOpen(true);
      if (e.data.type === '__deactivate_edit_mode') setTweaksOpen(false);
    };
    window.addEventListener('message', handler);
    window.parent.postMessage({ type: '__edit_mode_available' }, '*');
    return () => window.removeEventListener('message', handler);
  }, []);

  const setTweak = (k, v) => {
    const next = { ...tweaks, [k]: v };
    setTweaks(next);
    window.parent.postMessage({ type: '__edit_mode_set_keys', edits: { [k]: v } }, '*');
  };

  const handleLogin = (newUserState, name, newRole) => {
    setUserState(newUserState);
    if (name) setUserName(name);
    if (newRole) setRole(newRole);
    setScreen('dashboard');
  };

  // Show login if not yet authenticated
  if (userState === 'login') {
    return <Login onLogin={handleLogin}/>;
  }

  const myProjects = PROJECTS.filter(p => p.mine);
  const project = PROJECTS.find(p => p.id === projectId) || myProjects[0] || PROJECTS[0];

  const screenLabel = {
    dashboard: '01 Dashboard', idea: '02 Idea Capture', workspace: '03 Workspace',
    form: '04 Intake Form', governance: '05 Governance', portfolio: '06 Platform View',
    projects: '07 Projects', playbook: '08 Playbook',
  }[screen];

  let body = null;
  if (screen === 'dashboard') {
    if (role === 'admin') body = <AdminDashboard setScreen={setScreen} setProjectId={setProjectId} userName={userName}/>;
    else if (userState === 'new') body = <FirstTimeHome setScreen={setScreen}/>;
    else body = <Dashboard setScreen={setScreen} setProjectId={setProjectId} myProjects={myProjects} userName={userName}/>;
  }
  else if (screen === 'idea')       body = <IdeaCapture setScreen={setScreen}/>;
  else if (screen === 'workspace')  body = <Workspace   project={project} setScreen={setScreen}/>;
  else if (screen === 'form')       body = <FormCoFill  setScreen={setScreen}/>;
  else if (screen === 'governance') body = <Governance  setScreen={setScreen}/>;
  else if (screen === 'portfolio' && role === 'admin')  body = <Portfolio setScreen={setScreen}/>;
  else if (screen === 'projects'  && role === 'admin')  body = <Projects  setScreen={setScreen} setProjectId={setProjectId}/>;
  else if (screen === 'playbook')   body = <Playbook    setScreen={setScreen}/>;

  return (
    <>
      <div data-screen-label={screenLabel} style={{height:'100vh'}}>
        <Shell project={project} setProjectId={setProjectId} screen={screen} setScreen={setScreen}
          role={role} setRole={setRole} userState={userState} myProjects={myProjects}
          onLogout={() => { localStorage.removeItem('atlas.userState'); setUserState('login'); }}>
          {body}
        </Shell>
      </div>
      <AtlasWidget screen={screen}/>
      {tweaksOpen && <TweaksPanel tweaks={tweaks} setTweak={setTweak} userState={userState} setUserState={setUserState} role={role} setRole={setRole} onClose={() => setTweaksOpen(false)}/>}
    </>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
