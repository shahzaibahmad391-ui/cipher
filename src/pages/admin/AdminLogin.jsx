import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAdmin } from '../../context/AdminContext'

export default function AdminLogin() {
  const { login, isAdmin } = useAdmin()
  const nav = useNavigate()
  const [pw, setPw] = useState('')
  const [err, setErr] = useState(false)
  const [loading, setLoading] = useState(false)

  if (isAdmin) { nav('/admin/dashboard'); return null }

  function handleLogin(e) {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      const ok = login(pw)
      if (ok) nav('/admin/dashboard')
      else { setErr(true); setLoading(false) }
    }, 800)
  }

  return (
    <div className="page grain" style={{display:'flex',alignItems:'center',justifyContent:'center',minHeight:'100vh'}}>
      <div className="orb orb-1"/><div className="orb orb-2"/>
      <div style={{width:'100%',maxWidth:380,position:'relative',zIndex:1}}>
        <div style={{textAlign:'center',marginBottom:32}}>
          <p style={{fontFamily:'var(--ff-display)',fontSize:40,
            background:'linear-gradient(135deg,var(--violet),var(--pink))',
            WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',marginBottom:8}}>CIPHER</p>
          <p style={{fontFamily:'var(--ff-mono)',fontSize:13,color:'var(--muted)',letterSpacing:'0.08em'}}>ADMIN ACCESS</p>
        </div>
        <div className="card" style={{borderRadius:20,padding:'36px'}}>
          <label style={{fontSize:13,color:'var(--muted)',display:'block',marginBottom:8}}>Password</label>
          <input className="input" type="password" placeholder="Enter admin password"
            value={pw} onChange={e=>{setPw(e.target.value);setErr(false)}}
            onKeyDown={e=>e.key==='Enter'&&handleLogin(e)}
            style={{marginBottom:err?8:20,borderColor:err?'var(--pink)':undefined}}/>
          {err && <p style={{fontSize:13,color:'var(--pink)',marginBottom:16}}>Incorrect password.</p>}
          <button className="btn btn-primary" style={{width:'100%',fontSize:15,padding:'14px'}}
            onClick={handleLogin} disabled={loading}>
            {loading ? <><div className="spinner" style={{borderTopColor:'#fff'}}/>Verifying…</> : 'Login'}
          </button>
        </div>
        <p style={{textAlign:'center',fontSize:12,color:'var(--muted)',marginTop:20}}>
          Not an admin? <button className="btn btn-ghost" style={{padding:'0 4px',fontSize:12}} onClick={()=>nav('/')}>Back to site</button>
        </p>
      </div>
    </div>
  )
}