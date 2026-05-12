import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const perks = [
  '10 full album concept generations',
  'AI tracklist (8–12 tracks)',
  'Custom cover art via DALL-E 3',
  'Color palette + mood description',
  'Saved to personal history',
  'No subscription, ever',
]

const faq = [
  { q: 'What is a generation?', a: 'One generation = one complete album concept. That includes a title, full tracklist, a color palette, a description, and a custom AI-generated cover image.' },
  { q: 'Do credits expire?', a: 'No. Your 10 credits stay in your browser until you use them. Clear your browser data and they\'re gone, so don\'t do that.' },
  { q: 'Can I buy more than one pack?', a: 'Yes — each $2 purchase adds 10 more credits on top of whatever you have left.' },
  { q: 'Is the cover art actually AI-generated?', a: 'Yes. Claude writes a detailed image prompt based on your album concept, then DALL-E 3 renders it.' },
]

export default function Pricing() {
  const nav = useNavigate()

  return (
    <div className="page grain">
      <div className="orb orb-1"/><div className="orb orb-2"/>
      <Navbar />
      <div className="page-content">
        <section className="section">
          <div className="container" style={{textAlign:'center'}}>
            <div className="badge badge-violet" style={{marginBottom:20}}>Simple Pricing</div>
            <h1 style={{fontSize:'clamp(48px,8vw,96px)',marginBottom:16,
              background:'linear-gradient(135deg,#fff,var(--violet))',
              WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>
              ONE PRICE.<br/>ZERO TRICKS.
            </h1>
            <p style={{color:'var(--muted)',fontSize:18,marginBottom:72}}>No subscription. No upsells. Just $2.</p>

            {/* Pricing card */}
            <div style={{display:'flex',justifyContent:'center',marginBottom:80}}>
              <div className="card" style={{
                width:'100%',maxWidth:440,
                background:'linear-gradient(160deg,rgba(139,92,246,0.14),rgba(236,72,153,0.07))',
                border:'1.5px solid rgba(139,92,246,0.4)',
                borderRadius:24,padding:'48px 40px',
                boxShadow:'0 0 60px rgba(139,92,246,0.15)',
                position:'relative'
              }}>
                <div className="badge badge-pink" style={{marginBottom:20}}>Most Popular</div>
                <div style={{fontFamily:'var(--ff-display)',fontSize:96,lineHeight:1,marginBottom:4}}>$2</div>
                <div style={{color:'var(--muted)',marginBottom:32,fontSize:15}}>one-time payment</div>
                <ul style={{listStyle:'none',marginBottom:40,textAlign:'left'}}>
                  {perks.map((p,i) => (
                    <li key={i} style={{display:'flex',alignItems:'center',gap:12,marginBottom:14,fontSize:15}}>
                      <span style={{color:'var(--violet)',fontSize:18}}>✓</span>
                      {p}
                    </li>
                  ))}
                </ul>
                <button className="btn btn-primary" style={{width:'100%',fontSize:17,padding:'16px'}} onClick={() => nav('/checkout')}>
                  Buy 10 Credits — $2
                </button>
              </div>
            </div>

            {/* FAQ */}
            <div style={{maxWidth:640,margin:'0 auto',textAlign:'left'}}>
              <h2 style={{fontSize:36,marginBottom:32,textAlign:'center'}}>FAQ</h2>
              {faq.map((item,i) => (
                <div key={i} className="card" style={{marginBottom:12,padding:'20px 24px'}}>
                  <p style={{fontWeight:600,marginBottom:8}}>{item.q}</p>
                  <p style={{color:'var(--muted)',fontSize:14,lineHeight:1.7}}>{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <Footer />
      </div>
    </div>
  )
}