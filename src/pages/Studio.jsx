import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCredits } from '../context/CreditsContext'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const GENRES = ['Trap','Drill','R&B','Ambient','Hyperpop','Shoegaze','Jazz','Metal','Phonk','Indie']
const MOODS  = ['Melancholic','Euphoric','Dark','Dreamy','Aggressive','Nostalgic','Ethereal','Raw']
const ERAS   = ['2000s','2010s','2020s','Timeless','Futuristic','Retro 80s','90s']

const DUMMY_ALBUMS = [
  {
    title: 'CATHEDRAL OF STATIC',
    genre: 'Shoegaze', mood: 'Ethereal', era: 'Timeless',
    description: 'A dense, reverb-soaked journey through grief and transcendence. Wall-of-sound guitars dissolve into ambient passages. Like staring into a light too bright to name.',
    palette: ['#1a0533','#6d28d9','#a78bfa','#f0abfc','#fdf4ff'],
    tracks: ['Ultraviolet Hymn','Glass Saint','The Weight of Everything','Halo Static','Burning Without Heat','Pale Architecture','Violet Ground','Nowhere Sacred','Signal Loss','Last Form','Afterimage'],
  },
  {
    title: 'NEON EULOGY',
    genre: 'Trap', mood: 'Dark', era: '2020s',
    description: 'Late nights, bad decisions, and the city that never asks if you are okay. 808s that sound like heartbeats and hi-hats like broken glass.',
    palette: ['#0a0a0a','#ff007a','#ff6b00','#1a1a2e','#16213e'],
    tracks: ['Intro (Neon)','Nobody Prays for Me','Carbon Copy','Eulogy Pt. 1','Pink Smoke','No Witness','Rot','Eulogy Pt. 2','ICU','Last Cigarette'],
  },
  {
    title: 'GHOST FREQUENCIES',
    genre: 'Ambient', mood: 'Melancholic', era: 'Futuristic',
    description: 'Transmissions from a satellite no one remembers launching. Slow, drifting textures that feel like memories from a life you never lived.',
    palette: ['#000d1a','#003366','#0077b6','#90e0ef','#caf0f8'],
    tracks: ['Signal Origin','Drift','Blue Shift','Orbital Decay','The Quiet Expanse','Frozen Frequency','Unmoored','Last Transmission','Reentry','Silence Protocol'],
  },
  {
    title: 'SAVAGE GEOMETRY',
    genre: 'Drill', mood: 'Aggressive', era: '2020s',
    description: 'Cold, calculated, and ruthless. Sliding 808s cut like blades through minimal percussion. Every track is a blueprint for dominance.',
    palette: ['#0a0a0a','#1a1a1a','#ff0000','#8b0000','#2d2d2d'],
    tracks: ['Architect','Cold Math','Red Print','No Feelings','Geometry','Pressure Test','Calculated','Void Walk','Sharp Angles','Exit Strategy','Outro (Blueprint)'],
  },
  {
    title: 'VELVET COSMOS',
    genre: 'R&B', mood: 'Dreamy', era: '2010s',
    description: 'Silk sheets and city lights. A late-night record about love that feels like a dream you are afraid to wake up from.',
    palette: ['#1a0022','#6b0f6b','#c77dff','#e0aaff','#f8edff'],
    tracks: ['Arrive','Closer Than Before','Velvet','3AM (Interlude)','Orbit','Tell Me Lies Softly','Saturn Return','Dissolve','Cosmos','Stay Till Morning'],
  },
  {
    title: 'HOLLOW SUN',
    genre: 'Indie', mood: 'Nostalgic', era: '2010s',
    description: 'Summer ending too fast. Fuzzy guitars and cracked vocals about growing up and leaving things behind. Sounds like old photographs smell.',
    palette: ['#2d1b00','#a0522d','#f4a460','#ffd700','#fffaf0'],
    tracks: ['Screen Door','Seventeen Again','Golden Bruise','The Last Good Summer','Polaroid','Overgrown','Leave the Light','August Teeth','Honey Rust','Fade Out (Reprise)'],
  },
  {
    title: 'CHROME CATHEDRAL',
    genre: 'Hyperpop', mood: 'Euphoric', era: 'Futuristic',
    description: 'Shattered glass pop. Pitched-up vocals, blown-out 808s, and melodies so sweet they rot your teeth. Built for the internet kids who feel everything at 200%.',
    palette: ['#ff00ff','#00ffff','#ffffff','#ff69b4','#7b2fff'],
    tracks: ['BOOT UP','Candy Teeth','Glitch Angel','S0FT C0RE','Hyperreal','Delete My Heart','404 (Not Found)','Rave Ghost','Sugar Crash','Final Form','OUTRO.exe'],
  },
  {
    title: 'OCEAN OF LEAD',
    genre: 'Metal', mood: 'Aggressive', era: 'Timeless',
    description: 'Crushing, relentless, and oddly cathartic. Down-tuned guitars like collapsing buildings. A record about rage that finally has somewhere to go.',
    palette: ['#0d0d0d','#1a1a1a','#333333','#888888','#c0c0c0'],
    tracks: ['Descent','Iron Lung','God of Nothing','Cavity','Ocean of Lead','The Hollow King','Bone Machine','Weight of Ash','Obliterate','Ruins (Outro)'],
  },
  {
    title: 'MIDNITE SERMON',
    genre: 'Phonk', mood: 'Dark', era: '2020s',
    description: 'Memphis underground meets drift culture. Chopped samples, cowbell, and a bassline that vibrates your chest. Made for 3AM drives with no destination.',
    palette: ['#0a0005','#3d0000','#8b0000','#cc0000','#ff4444'],
    tracks: ['Sermon Intro','DRIFTER','Hellcat Gospel','666 BPM','Midnight Mass','Phantom Whip','Sinner Strut','Blood on Chrome','Last Rites','FADE2RED'],
  },
  {
    title: 'PAPER TOWNS',
    genre: 'Jazz', mood: 'Nostalgic', era: 'Retro 80s',
    description: 'A smoky, late-night jazz record that sounds like a city you visited once and never stopped thinking about. Warm Rhodes, brushed snare, and a trumpet that aches.',
    palette: ['#1a0f00','#4a3000','#b8860b','#ffd700','#fff8dc'],
    tracks: ['Arrival','Corner Table','She Left on a Tuesday','Blue in Green (Revisited)','Rain on Glass','The Long Way Home','Midnight Errand','Last Call','Paper Town','Departure Gate'],
  },
  {
    title: 'STATIC BLOOM',
    genre: 'Neo Soul', mood: 'Melancholic', era: '2010s',
    description: 'Warm but wounded. Layered harmonies over dusty drums and live bass. A record about healing that does not rush itself.',
    palette: ['#1a0a00','#3d1f00','#8b4513','#d2691e','#f5deb3'],
    tracks: ['Bloom','Worthwhile','Honey and Rust','Slow Burn','Garden State of Mind','Water','Self Portrait','Almost Whole','Roots','Come Home'],
  },
]

function AlbumCard({ album }) {
  return (
    <div className="card scale-in" style={{marginTop:40,padding:0,overflow:'hidden'}}>
      {/* Cover art placeholder */}
      <div style={{
        height:240,
        background:`linear-gradient(135deg, ${album.palette[0]}, ${album.palette[2]}, ${album.palette[4] || album.palette[1]})`,
        display:'flex',alignItems:'center',justifyContent:'center',
        position:'relative'
      }}>
        <div style={{textAlign:'center'}}>
          <p style={{fontFamily:'var(--ff-display)',fontSize:36,letterSpacing:'0.1em'}}>{album.title}</p>
          <p style={{color:'rgba(255,255,255,0.6)',fontSize:13,fontFamily:'var(--ff-mono)'}}>{album.genre} · {album.era}</p>
        </div>
        <div className="badge badge-violet" style={{position:'absolute',top:16,right:16}}>AI CONCEPT</div>
      </div>

      <div style={{padding:28}}>
        {/* Palette */}
        <div style={{display:'flex',gap:8,marginBottom:20}}>
          {album.palette.map((c,i) => (
            <div key={i} title={c} style={{width:36,height:36,borderRadius:8,background:c,border:'1px solid rgba(255,255,255,0.1)'}}/>
          ))}
        </div>

        {/* Description */}
        <p style={{color:'var(--muted)',fontSize:14,lineHeight:1.8,marginBottom:24}}>{album.description}</p>

        {/* Tracklist */}
        <div>
          <p style={{fontFamily:'var(--ff-mono)',fontSize:12,color:'var(--violet)',marginBottom:12,letterSpacing:'0.08em'}}>TRACKLIST</p>
          {album.tracks.map((t,i) => (
            <div key={i} style={{display:'flex',gap:16,padding:'8px 0',borderBottom:'1px solid var(--border)',fontSize:14}}>
              <span style={{color:'var(--muted)',fontFamily:'var(--ff-mono)',fontSize:12,width:20,flexShrink:0}}>{String(i+1).padStart(2,'0')}</span>
              <span>{t}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Studio() {
  const { credits, spendCredit } = useCredits()
  const nav = useNavigate()
  const [prompt, setPrompt] = useState('')
  const [genre, setGenre] = useState('Trap')
  const [mood, setMood] = useState('Dark')
  const [era, setEra] = useState('2020s')
  const [energy, setEnergy] = useState(70)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [toast, setToast] = useState('')

  function showToast(msg) {
    setToast(msg)
    setTimeout(() => setToast(''), 3000)
  }

  function handleGenerate() {
    if (credits <= 0) { nav('/pricing'); return }
    if (!prompt.trim()) { showToast('Enter a prompt first.'); return }
    setLoading(true)
    setResult(null)
    const spent = spendCredit()
    if (!spent) { setLoading(false); return }

    // Dummy generation — pick a random album and inject user params
    setTimeout(() => {
      const base = DUMMY_ALBUMS[Math.floor(Math.random() * DUMMY_ALBUMS.length)]
      const generated = { ...base, genre, mood, era }
      // Save to history
      const hist = JSON.parse(localStorage.getItem('cipher_history') || '[]')
      hist.unshift({ ...generated, id: Date.now(), createdAt: new Date().toISOString(), promptUsed: prompt })
      localStorage.setItem('cipher_history', JSON.stringify(hist.slice(0,50)))
      setResult(generated)
      setLoading(false)
    }, 2200)
  }

  return (
    <div className="page grain">
      <div className="orb orb-1"/><div className="orb orb-3"/>
      <Navbar />
      <div className="page-content">
        <section className="section">
          <div className="container">
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:48,alignItems:'start'}}>

              {/* Left — controls */}
              <div className="fade-up">
                <div className="badge badge-violet" style={{marginBottom:16}}>Studio</div>
                <h1 style={{fontSize:56,marginBottom:8}}>CREATE</h1>
                <p style={{color:'var(--muted)',marginBottom:32}}>Describe your vibe. We'll build the album.</p>

                {credits <= 0 && (
                  <div className="card" style={{background:'rgba(236,72,153,0.08)',border:'1px solid rgba(236,72,153,0.3)',marginBottom:24,padding:'16px 20px'}}>
                    <p style={{fontSize:14}}>You're out of credits. <button className="btn btn-ghost" style={{padding:'0 4px',color:'var(--pink)',fontWeight:600}} onClick={()=>nav('/pricing')}>Buy 10 for $2 →</button></p>
                  </div>
                )}

                <div style={{marginBottom:20}}>
                  <label style={{fontSize:13,color:'var(--muted)',display:'block',marginBottom:8}}>DESCRIBE YOUR VIBE</label>
                  <textarea className="textarea" rows={4} placeholder="e.g. Travis Scott driving through a futuristic city at night, sad but euphoric, Astroworld energy…"
                    value={prompt} onChange={e=>setPrompt(e.target.value)}/>
                </div>

                {/* Genre */}
                <div style={{marginBottom:20}}>
                  <label style={{fontSize:13,color:'var(--muted)',display:'block',marginBottom:8}}>GENRE</label>
                  <div style={{display:'flex',flexWrap:'wrap',gap:8}}>
                    {GENRES.map(g => (
                      <button key={g} onClick={()=>setGenre(g)}
                        style={{padding:'6px 14px',borderRadius:999,fontSize:13,cursor:'pointer',
                          border:`1px solid ${genre===g?'var(--violet)':'var(--border)'}`,
                          background:genre===g?'rgba(139,92,246,0.15)':'transparent',
                          color:genre===g?'var(--violet)':'var(--muted)',transition:'all 0.15s'}}>
                        {g}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Mood */}
                <div style={{marginBottom:20}}>
                  <label style={{fontSize:13,color:'var(--muted)',display:'block',marginBottom:8}}>MOOD</label>
                  <div style={{display:'flex',flexWrap:'wrap',gap:8}}>
                    {MOODS.map(m => (
                      <button key={m} onClick={()=>setMood(m)}
                        style={{padding:'6px 14px',borderRadius:999,fontSize:13,cursor:'pointer',
                          border:`1px solid ${mood===m?'var(--pink)':'var(--border)'}`,
                          background:mood===m?'rgba(236,72,153,0.12)':'transparent',
                          color:mood===m?'var(--pink)':'var(--muted)',transition:'all 0.15s'}}>
                        {m}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Era */}
                <div style={{marginBottom:24}}>
                  <label style={{fontSize:13,color:'var(--muted)',display:'block',marginBottom:8}}>ERA</label>
                  <div style={{display:'flex',flexWrap:'wrap',gap:8}}>
                    {ERAS.map(e => (
                      <button key={e} onClick={()=>setEra(e)}
                        style={{padding:'6px 14px',borderRadius:999,fontSize:13,cursor:'pointer',
                          border:`1px solid ${era===e?'var(--cyan)':'var(--border)'}`,
                          background:era===e?'rgba(6,182,212,0.12)':'transparent',
                          color:era===e?'var(--cyan)':'var(--muted)',transition:'all 0.15s'}}>
                        {e}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Energy */}
                <div style={{marginBottom:36}}>
                  <label style={{fontSize:13,color:'var(--muted)',display:'block',marginBottom:8}}>
                    ENERGY — <span style={{color:'var(--violet)'}}>{energy}%</span>
                  </label>
                  <input type="range" min={0} max={100} value={energy} onChange={e=>setEnergy(+e.target.value)}
                    style={{width:'100%',accentColor:'var(--violet)'}}/>
                </div>

                <button className="btn btn-primary" style={{width:'100%',fontSize:16,padding:'16px'}}
                  onClick={handleGenerate} disabled={loading}>
                  {loading
                    ? <><div className="spinner" style={{borderTopColor:'#fff'}}/> Generating…</>
                    : credits > 0 ? `Generate — 1 Credit (${credits} left)` : 'Buy Credits to Generate'}
                </button>
              </div>

              {/* Right — output */}
              <div>
                {!result && !loading && (
                  <div className="card" style={{
                    height:400,display:'flex',flexDirection:'column',
                    alignItems:'center',justifyContent:'center',
                    border:'1.5px dashed var(--border)',background:'transparent',
                    color:'var(--muted)',textAlign:'center',gap:12
                  }}>
                    <div style={{fontSize:48}}>🎵</div>
                    <p style={{fontFamily:'var(--ff-mono)',fontSize:13}}>Your album will appear here</p>
                  </div>
                )}
                {loading && (
                  <div className="card" style={{
                    height:400,display:'flex',flexDirection:'column',
                    alignItems:'center',justifyContent:'center',gap:20
                  }}>
                    <div className="spinner" style={{width:40,height:40,borderWidth:3}}/>
                    <p style={{color:'var(--muted)',fontFamily:'var(--ff-mono)',fontSize:13,animation:'pulse 1.5s infinite'}}>
                      Building your universe…
                    </p>
                  </div>
                )}
                {result && <AlbumCard album={result} />}
              </div>
            </div>
          </div>
        </section>
        <Footer />
      </div>
      {toast && <div className="toast">{toast}</div>}
    </div>
  )
}
