import React,{useContext,useState} from 'react';
import {Link,Navigate} from 'react-router-dom';
import {Auth} from '@airvault/auth';
import {Button} from './Button.jsx';
export function Dashboard({admin=false}) {
  const {user,token,logout}=useContext(Auth);
  const [verified,setVerified]=useState(null);
  const [attempt,setAttempt]=useState(0);
  React.useEffect(()=>{
    if(!token)return;
    const controller=new AbortController();
    setVerified(null);
    fetch(admin?'/api/admin':'/api/me',{headers:{Authorization:'Bearer '+token},signal:controller.signal})
      .then(async response=>{
        if(response.status===401){logout();return}
        if(!response.ok)throw Error(response.status===403?'You do not have access to this workspace.':'Unable to load your account. Please try again.');
        setVerified(await response.json());
      }).catch(error=>{if(error.name!=='AbortError')setVerified({error:error.message})});
    return ()=>controller.abort();
  },[token,admin,attempt,logout]);
  if(!user)return <Navigate to={admin?'/admin':'/login'} replace/>;
  if(admin&&user.role!=='admin')return <Navigate to="/admin" replace/>;
  if(!admin&&user.role==='admin')return <Navigate to="/admin/dashboard" replace/>;
  const initials=user.name.split(' ').filter(Boolean).slice(0,2).map(part=>part[0]).join('').toUpperCase();
  return <div className="dashboard">
    <aside className="dashboard-sidebar" aria-label="Workspace navigation">
      <div className="workspace-label"><span className="workspace-icon" aria-hidden="true">â—ˆ</span><div><strong>AirVault workspace</strong><small>{admin?'Administration':'Trade account'}</small></div></div>
      <nav className="dashboard-nav"><Link aria-current="page" className="selected" to={admin?'/admin/dashboard':'/account'}>Overview <span aria-hidden="true">â†—</span></Link><a href="#account-profile">My profile</a><Link to="/about">About AirVault</Link><Link to="/">Public website</Link></nav>
      <div className="sidebar-note"><strong>Built for your trade.</strong><p>Residential, commercial and industrial HVAC supply.</p><span>Guildford, NSW 2161</span></div>
    </aside>
    <section className="dashboard-main" aria-label={admin?'Admin dashboard':'Account dashboard'}>
      <div className="dashboard-heading"><div><p>{admin?'Administration / Overview':'My account / Overview'}</p><h1>Welcome, {user.name.split(' ')[0]}.</h1><div className="dashboard-intro">{admin?'Your AirVault administration workspace.':'Your connection to Advanced Air Parts starts here.'}</div></div><span className="role-pill">{admin?'Administrator':'Trade account'}</span></div>
      {!verified?<div className="dashboard-feedback" role="status">Loading your account detailsâ€¦</div>:verified.error?<div className="dashboard-feedback" role="alert"><p>{verified.error}</p><Button onClick={()=>setAttempt(value=>value+1)}>Try again</Button></div>:<>
      <div className="dashboard-banner"><div><span className="connection-label">Account connected</span><h2>{admin?'A foundation for better trade service.':'A simpler way to stay connected.'}</h2><p>{admin?'Your administrator access is active. This initial workspace brings your account details together.':'Your account is ready. Explore the business behind AirVault and the next steps for our digital trade platform.'}</p><Link to="/about">Explore AirVault <span aria-hidden="true">â†—</span></Link></div><div className="banner-mark" aria-hidden="true">â—ˆ</div></div>
      <div className="dashboard-grid">
        <section className="profile-card" id="account-profile"><div className="card-heading"><h2>Account details</h2><span>Profile</span></div><div className="profile-person"><div className="profile-avatar" aria-hidden="true">{initials}</div><div><h3>{user.name}</h3><p>{admin?'Administrator':'AirVault member'}</p></div></div><dl><div><dt>Email address</dt><dd>{user.email}</dd></div><div><dt>Account role</dt><dd>{user.role==='admin'?'Administrator':'User'}</dd></div><div><dt>Workspace access</dt><dd><span className="access-dot"/>Signed in</dd></div></dl><p className="profile-help">For your security, refreshing this page ends your current session.</p><button className="dashboard-signout" onClick={logout}>Sign out of account</button></section>
        <section className="roadmap-card"><div className="card-heading"><h2>What's next for AirVault</h2><span>Planned</span></div><p>Our digital trade platform is growing. These features are not available yet.</p><ul className="roadmap-list">{[['Self-service ordering','HVAC spare parts ordering across web and mobile.'],['Trade pricing','Trade-focused pricing for licensed Australian professionals.'],['Connected dispatch','Automated dispatch with Australia Post and StarTrack.']].map(([title,description])=><li key={title}><span className="roadmap-symbol" aria-hidden="true">â—‡</span><div><h3>{title}</h3><p>{description}</p></div></li>)}</ul><Link to="/about">Read about the project</Link></section>
      </div><div className="dashboard-business"><strong>Advanced Air Parts Pty Ltd</strong><span>HVAC spare parts for licensed Australian tradespeople.</span></div>
      </>}
    </section>
  </div>;
}
