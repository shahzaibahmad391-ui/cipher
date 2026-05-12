import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAdmin } from '../../context/AdminContext'
import { useCredits } from '../../context/CreditsContext'

function Toggle({ label, desc, value, onChange }) {
  return (
    <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'16px 0',borderBottom:'1px solid var(--border)'}}>
      <div>
        <p style={{fontWeight:600,fontSize:15}}>{label}</p>
        {desc && <p style={{color:'var(--muted)',fontSize:13}}>{desc}</p>}
      </div>
      <div onClick={() => onChange(!value)} style={{
        width:48,height:26,borderRadius:999,cursor:'pointer',
        background:value?'var(--violet)':'var(--surface2)',
        border:`1px solid ${value?'var(--violet)':'var(--border)'}`,
        position:'relative',transition:'all 0.2s'
      }}>
        <div style={{
          position:'absolute',top:3,
          left:value?22:3,
          width:18,height:18,borderRadius:'50%',
          background:'#fff',transition:'left 0.2s'
        }}/>
      </div>
    </div>
  )
}

function StatCard({ label, value, sub, color }) {
  return (
    <div className="card" style={{textAlign:'center'}}>
      <p style={{fontFamily:'var(--ff-display)',fontSize:56,color:color||'var(--text)',lineHeight:1}}>{value}</p>
      <p style={{fontWeight:600,marginBottom:4}}>{label}</p>
      {sub && <p style={{color:'var(--muted)',fontSize:13}}>{sub}</p>}
    </div>
  )
}

export default function AdminDashboard() {
  const { logout } = useAdmin()
  const { grantCredits } = useCredits()
  const nav = useNavigate()

  const [settings, setSettings] = useState({
    maintenance: false,
    signups: true,
    rateLimit: false,
    banner: false,
  })
  const [bannerText, setBannerText] = useState('🎉 CIPHER is live! 10 album concepts for just $2.')
  const [grantEmail, setGrantEmail] = useState('')
  const [grantAmt, setGrantAmt] = useState(10)
  const [grantMsg, setGrantMsg] = useState('')
  const [tab, setTab] = useState('overview')

  const history = JSON.parse(localStorage.getItem('cipher_history') || '[]')

  function handleGrant() {
    if (!grantEmail.trim()) return
    grantCredits(grantAmt)
    setGrantMsg(`✓ Granted ${grantAmt} credits to ${grantEmail}`)
    setGrantEmail('')
    setTimeout(() => setGrantMsg(''), 3000)
  }

  function handleLogout() { logout(); nav('/admin') }

  const tabs = ['overview','settings','credits','history']

  return (
    <div className="page grain" style={{minHeight:'100vh'}}>
      <div className="orb orb-1"/>

      {/* Top bar */}
      <div style={{
        position:'fixed',top:0,left:0,right:0,height:64,
        display:'flex',alignItems:'center',justifyContent:'space-between',
        padding:'0 32px',
        background:'rgba(9,8,15,0.9)',backdropFilter:'blur(16px)',
        borderBottom:'1px solid var(--border)',zIndex:100
      }}>
        <div style={{display:'flex',alignItems:'center',gap:16}}>
          <span style={{fontFamily:'var(--ff-display)',fontSize:26,
            background:'linear-gradient(135deg,var(--violet),var(--pink))',
            WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>CIPHER</span>
          <span className="badge badge-violet">ADMIN</span>
        </div>
        <div style={{display:'flex',gap:8}}>
          <button className="btn btn-ghost" style={{fontSize:13}} onClick={() => nav('/')}>View Site</button>
          <button className="btn btn-outline" style={{fontSize:13,padding:'8px 18px'}} onClick={handleLogout}>Logout</button>
        </div>
      </div>

      <div style={{paddingTop:64,position:'relative',zIndex:1}}>
        {/* Banner preview */}
        {settings.banner && (
          <div style={{background:'linear-gradient(90deg,var(--violet),var(--pink))',padding:'10px 24px',textAlign:'center',fontSize:14,fontWeight:500}}>
            {bannerText}
          </div>
        )}

        <div style={{maxWidth:1000,margin:'0 auto',padding:'40px 24px'}}>
          {/* Tab nav */}
          <div style={{display:'flex',gap:4,marginBottom:40,background:'var(--surface)',borderRadius:12,padding:4,width:'fit-content',border:'1px solid var(--border)'}}>
            {tabs.map(t => (
              <button key={t} onClick={() => setTab(t)}
                style={{padding:'8px 20px',borderRadius:8,fontSize:14,fontWeight:500,cursor:'pointer',border:'none',
                  background:tab===t?'var(--violet)':'transparent',
                  color:tab===t?'#fff':'var(--muted)',transition:'all 0.15s',fontFamily:'var(--ff-body)',textTransform:'capitalize'}}>
                {t}
              </button>
            ))}
          </div>

          {/* Overview */}
          {tab === 'overview' && (
            <div className="fade-up">
              <h2 style={{fontSize:40,marginBottom:32}}>OVERVIEW</h2>
              <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))',gap:20,marginBottom:40}}>
                <StatCard label="Total Users" value="247" sub="+12 this week" color="var(--violet)"/>
                <StatCard label="Generations Today" value="89" sub="↑ 23% vs yesterday" color="var(--pink)"/>
                <StatCard label="Revenue (MTD)" value="$312" sub="156 purchases" color="var(--cyan)"/>
                <StatCard label="Credits in Use" value={localStorage.getItem('cipher_credits')||'0'} sub="current session" color="#22c55e"/>
              </div>
              <div className="card">
                <p style={{fontFamily:'var(--ff-mono)',fontSize:12,color:'var(--violet)',marginBottom:16,letterSpacing:'0.08em'}}>RECENT ACTIVITY</p>
                {['User purchased 10 credits — $2.00','Generation completed: "NEON EULOGY"','New signup: user@example.com','Generation completed: "CATHEDRAL OF STATIC"','User purchased 10 credits — $2.00'].map((a,i)=>(
                  <div key={i} style={{display:'flex',justifyContent:'space-between',padding:'10px 0',borderBottom:'1px solid var(--border)',fontSize:14}}>
                    <span style={{color:'var(--muted)'}}>{a}</span>
                    <span style={{color:'var(--muted)',fontSize:12,fontFamily:'var(--ff-mono)'}}>{i+1}m ago</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Settings */}
          {tab === 'settings' && (
            <div className="fade-up">
              <h2 style={{fontSize:40,marginBottom:32}}>SETTINGS</h2>
              <div className="card" style={{marginBottom:24}}>
                <p style={{fontFamily:'var(--ff-mono)',fontSize:12,color:'var(--violet)',marginBottom:4,letterSpacing:'0.08em'}}>SITE CONTROLS</p>
                <Toggle label="Maintenance Mode" desc="Takes the site offline for visitors" value={settings.maintenance} onChange={v=>setSettings(s=>({...s,maintenance:v}))}/>
                <Toggle label="New Signups" desc="Allow new users to purchase credits" value={settings.signups} onChange={v=>setSettings(s=>({...s,signups:v}))}/>
                <Toggle label="Rate Limiting" desc="Limit each user to 3 generations/hour" value={settings.rateLimit} onChange={v=>setSettings(s=>({...s,rateLimit:v}))}/>
                <Toggle label="Announcement Banner" desc="Show banner across top of site" value={settings.banner} onChange={v=>setSettings(s=>({...s,banner:v}))}/>
              </div>
              {settings.banner && (
                <div className="card">
                  <label style={{fontSize:13,color:'var(--muted)',display:'block',marginBottom:8}}>BANNER TEXT</label>
                  <input className="input" value={bannerText} onChange={e=>setBannerText(e.target.value)} style={{marginBottom:16}}/>
                  <p style={{fontSize:12,color:'var(--muted)'}}>Preview visible at the top of this page.</p>
                </div>
              )}
            </div>
          )}

          {/* Credits */}
          {tab === 'credits' && (
            <div className="fade-up">
              <h2 style={{fontSize:40,marginBottom:32}}>CREDIT MANAGER</h2>
              <div className="card" style={{maxWidth:480}}>
                <p style={{fontFamily:'var(--ff-mono)',fontSize:12,color:'var(--violet)',marginBottom:20,letterSpacing:'0.08em'}}>GRANT CREDITS</p>
                <label style={{fontSize:13,color:'var(--muted)',display:'block',marginBottom:8}}>User Email</label>
                <input className="input" placeholder="user@example.com" value={grantEmail}
                  onChange={e=>setGrantEmail(e.target.value)} style={{marginBottom:16}}/>
                <label style={{fontSize:13,color:'var(--muted)',display:'block',marginBottom:8}}>Credits to Grant</label>
                <input className="input" type="number" min={1} max={100} value={grantAmt}
                  onChange={e=>setGrantAmt(+e.target.value)} style={{marginBottom:24}}/>
                <button className="btn btn-primary" style={{width:'100%'}} onClick={handleGrant}>
                  Grant {grantAmt} Credits
                </button>
                {grantMsg && <p style={{marginTop:12,color:'#22c55e',fontSize:14}}>{grantMsg}</p>}
                <p style={{fontSize:12,color:'var(--muted)',marginTop:16}}>
                  In demo mode, credits are granted to the current session.
                </p>
              </div>
            </div>
          )}

          {/* History */}
          {tab === 'history' && (
            <div className="fade-up">
              <h2 style={{fontSize:40,marginBottom:32}}>GENERATION HISTORY</h2>
              {history.length === 0 ? (
                <div className="card" style={{textAlign:'center',padding:48,border:'1.5px dashed var(--border)',background:'transparent'}}>
                  <p style={{color:'var(--muted)',fontFamily:'var(--ff-mono)',fontSize:13}}>No generations yet in this session.</p>
                </div>
              ) : (
                <div style={{display:'flex',flexDirection:'column',gap:12}}>
                  {history.map(a => (
                    <div key={a.id} className="card" style={{display:'flex',justifyContent:'space-between',alignItems:'center',flexWrap:'wrap',gap:12}}>
                      <div>
                        <p style={{fontWeight:600}}>{a.title}</p>
                        <p style={{color:'var(--muted)',fontSize:13}}>"{a.promptUsed?.slice(0,60)}…"</p>
                      </div>
                      <div style={{display:'flex',gap:8,alignItems:'center'}}>
                        <span className="badge badge-violet">{a.genre}</span>
                        <span style={{fontSize:12,color:'var(--muted)',fontFamily:'var(--ff-mono)'}}>{new Date(a.createdAt).toLocaleString()}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  )
}