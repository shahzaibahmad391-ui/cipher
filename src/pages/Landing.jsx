import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const features = [
  { icon: '🎵', title: 'AI Tracklist', desc: 'Claude generates a full album concept — title, tracks, themes, mood, everything.' },
  { icon: '🎨', title: 'Cover Art', desc: 'DALL-E 3 brings your album to life with a custom psychedelic cover image.' },
  { icon: '🎚️', title: 'Deep Controls', desc: 'Tune genre, mood, era, and energy sliders to shape your sound.' },
  { icon: '⚡', title: 'Instant Output', desc: 'Full album concept generated in under 15 seconds. No waiting.' },
  { icon: '📁', title: 'History', desc: 'Every concept you generate is saved to your personal history.' },
  { icon: '💸', title: 'Pay Once', desc: '$2 gets you 10 generations. No subscription, no hidden fees.' },
]

const marqueeItems = ['PSYCHEDELIC', 'TRAP', 'AMBIENT', 'HYPERPOP', 'JAZZ FUSION', 'SHOEGAZE', 'DRILL', 'INDIE', 'METAL', 'R&B', 'NEO SOUL', 'PHONK']

export default function Landing() {
  const nav = useNavigate()

  return (
    <div className="page grain">
      <div className="orb orb-1"/><div className="orb orb-2"/><div className="orb orb-3"/>
      <Navbar />
      <div className="page-content">

        {/* Hero */}
        <section className="section" style={{textAlign:'center',paddingBottom:64}}>
          <div className="container">
            <div className="badge badge-violet fade-up" style={{marginBottom:24,animationDelay:'0s'}}>
              Powered by Claude + DALL-E 3
            </div>
            <h1 className="fade-up" style={{fontSize:'clamp(64px,10vw,140px)',marginBottom:24,animationDelay:'0.1s',
              background:'linear-gradient(135deg, #fff 30%, var(--violet), var(--pink))',
              WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>
              CIPHER
            </h1>
            <p className="fade-up" style={{fontSize:20,color:'var(--muted)',maxWidth:540,margin:'0 auto 40px',animationDelay:'0.2s'}}>
              Describe a vibe. Get a full AI-generated album concept — tracklist, palette, cover art, and everything in between.
            </p>
            <div className="fade-up" style={{display:'flex',gap:16,justifyContent:'center',flexWrap:'wrap',animationDelay:'0.3s'}}>
              <button className="btn btn-primary" style={{fontSize:17,padding:'14px 36px'}} onClick={() => nav('/studio')}>
                Open Studio →
              </button>
              <button className="btn btn-outline" onClick={() => nav('/pricing')}>
                $2 for 10 generations
              </button>
            </div>
          </div>
        </section>

        {/* Marquee */}
        <div style={{overflow:'hidden',borderTop:'1px solid var(--border)',borderBottom:'1px solid var(--border)',padding:'14px 0',marginBottom:80}}>
          <div style={{display:'flex',animation:'marqueeTick 18s linear infinite',width:'max-content',gap:40}}>
            {[...marqueeItems,...marqueeItems].map((g,i) => (
              <span key={i} style={{fontFamily:'var(--ff-display)',fontSize:18,color:'var(--muted)',letterSpacing:'0.1em',whiteSpace:'nowrap'}}>
                {g} <span style={{color:'var(--violet)'}}>✦</span>
              </span>
            ))}
          </div>
        </div>

        {/* Features */}
        <section className="section" style={{paddingTop:0}}>
          <div className="container">
            <h2 style={{fontSize:48,textAlign:'center',marginBottom:12}}>EVERYTHING YOU NEED</h2>
            <p style={{textAlign:'center',color:'var(--muted)',marginBottom:56}}>One prompt. A full album universe.</p>
            <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))',gap:20}}>
              {features.map((f,i) => (
                <div key={i} className="card card-hover" style={{animationDelay:`${i*0.08}s`}}>
                  <div style={{fontSize:32,marginBottom:12}}>{f.icon}</div>
                  <h3 style={{fontSize:22,marginBottom:8}}>{f.title}</h3>
                  <p style={{color:'var(--muted)',fontSize:14,lineHeight:1.7}}>{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section" style={{paddingTop:0}}>
          <div className="container" style={{textAlign:'center'}}>
            <div className="card" style={{
              background:'linear-gradient(135deg, rgba(139,92,246,0.12), rgba(236,72,153,0.08))',
              border:'1px solid rgba(139,92,246,0.3)',
              padding:'72px 48px',
              borderRadius:24
            }}>
              <h2 style={{fontSize:56,marginBottom:16}}>READY TO CREATE?</h2>
              <p style={{color:'var(--muted)',fontSize:18,marginBottom:40,maxWidth:440,margin:'0 auto 40px'}}>
                10 full album concepts for $2. No subscription. Cancel anytime — there's nothing to cancel.
              </p>
              <button className="btn btn-primary" style={{fontSize:18,padding:'16px 48px'}} onClick={() => nav('/pricing')}>
                Get Started — $2
              </button>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  )
}
