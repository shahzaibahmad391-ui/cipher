import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCredits } from '../context/CreditsContext'
import Navbar from '../components/Navbar'

export default function Success() {
  const { addCredits } = useCredits()
  const nav = useNavigate()

  useEffect(() => { addCredits(10) }, [])

  return (
    <div className="page grain">
      <div className="orb orb-1"/><div className="orb orb-2"/>
      <Navbar />
      <div className="page-content">
        <section className="section" style={{textAlign:'center'}}>
          <div className="container">
            <div style={{fontSize:72,marginBottom:24}}>🎉</div>
            <div className="badge badge-green" style={{marginBottom:20}}>Payment Successful</div>
            <h1 style={{fontSize:'clamp(48px,8vw,96px)',marginBottom:16,
              background:'linear-gradient(135deg,#fff,var(--violet))',
              WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>
              YOU'RE IN.
            </h1>
            <p style={{color:'var(--muted)',fontSize:18,marginBottom:12}}>
              10 credits have been added to your account.
            </p>
            <p style={{color:'var(--muted)',fontSize:15,marginBottom:48}}>
              Each generation costs 1 credit. Go make something wild.
            </p>
            <div style={{display:'flex',gap:16,justifyContent:'center',flexWrap:'wrap'}}>
              <button className="btn btn-primary" style={{fontSize:17,padding:'14px 36px'}} onClick={() => nav('/studio')}>
                Open Studio →
              </button>
              <button className="btn btn-outline" onClick={() => nav('/')}>Back to Home</button>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}