import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function History() {
  const nav = useNavigate()
  const [history] = useState(() => JSON.parse(localStorage.getItem('cipher_history') || '[]'))

  return (
    <div className="page grain">
      <div className="orb orb-1"/>
      <Navbar />
      <div className="page-content">
        <section className="section">
          <div className="container">
            <div className="badge badge-violet" style={{marginBottom:16}}>Your Generations</div>
            <h1 style={{fontSize:56,marginBottom:8}}>HISTORY</h1>
            <p style={{color:'var(--muted)',marginBottom:48}}>Every album concept you've created lives here.</p>

            {history.length === 0 ? (
              <div className="card" style={{textAlign:'center',padding:'72px 40px',border:'1.5px dashed var(--border)',background:'transparent'}}>
                <div style={{fontSize:48,marginBottom:16}}>📂</div>
                <p style={{color:'var(--muted)',fontFamily:'var(--ff-mono)',fontSize:14,marginBottom:24}}>No generations yet</p>
                <button className="btn btn-primary" onClick={() => nav('/studio')}>Open Studio →</button>
              </div>
            ) : (
              <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(300px,1fr))',gap:20}}>
                {history.map(a => (
                  <div key={a.id} className="card card-hover" style={{padding:0,overflow:'hidden'}}>
                    <div style={{
                      height:140,
                      background:`linear-gradient(135deg,${a.palette?.[0]||'#1a0533'},${a.palette?.[2]||'#6d28d9'})`,
                      display:'flex',alignItems:'center',justifyContent:'center',padding:20
                    }}>
                      <p style={{fontFamily:'var(--ff-display)',fontSize:24,letterSpacing:'0.08em',textAlign:'center'}}>{a.title}</p>
                    </div>
                    <div style={{padding:20}}>
                      <div style={{display:'flex',gap:8,flexWrap:'wrap',marginBottom:12}}>
                        <span className="badge badge-violet">{a.genre}</span>
                        <span className="badge badge-pink">{a.mood}</span>
                        <span className="badge badge-cyan">{a.era}</span>
                      </div>
                      <p style={{color:'var(--muted)',fontSize:13,lineHeight:1.6,marginBottom:12,display:'-webkit-box',WebkitLineClamp:2,WebkitBoxOrient:'vertical',overflow:'hidden'}}>{a.description}</p>
                      <p style={{fontSize:12,color:'var(--muted)',fontFamily:'var(--ff-mono)'}}>
                        {a.tracks?.length} tracks · {new Date(a.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
        <Footer />
      </div>
    </div>
  )
}
