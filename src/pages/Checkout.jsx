import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'

export default function Checkout() {
  const nav = useNavigate()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ email:'', card:'', expiry:'', cvc:'' })

  function fmt(field, val) {
    if (field === 'card') val = val.replace(/\D/g,'').slice(0,16).replace(/(.{4})/g,'$1 ').trim()
    if (field === 'expiry') val = val.replace(/\D/g,'').slice(0,4).replace(/(.{2})/,'$1/')
    if (field === 'cvc') val = val.replace(/\D/g,'').slice(0,3)
    return val
  }

  function handleChange(e) {
    const { name, value } = e.target
    setForm(f => ({ ...f, [name]: fmt(name, value) }))
  }

  function handlePay(e) {
    e.preventDefault()
    if (!form.email || !form.card || !form.expiry || !form.cvc) return
    setLoading(true)
    setTimeout(() => nav('/success'), 1800)
  }

  return (
    <div className="page grain">
      <div className="orb orb-1"/>
      <Navbar />
      <div className="page-content">
        <section className="section">
          <div className="container" style={{display:'flex',justifyContent:'center'}}>
            <div style={{width:'100%',maxWidth:480}}>
              <div style={{textAlign:'center',marginBottom:40}}>
                <div className="badge badge-violet" style={{marginBottom:16}}>Secure Checkout</div>
                <h1 style={{fontSize:48,marginBottom:8}}>COMPLETE ORDER</h1>
                <p style={{color:'var(--muted)'}}>10 CIPHER credits · $2.00 USD</p>
              </div>

              <div className="card" style={{borderRadius:20,padding:'36px'}}>
                {/* Order summary */}
                <div style={{background:'var(--surface2)',borderRadius:10,padding:'16px 20px',marginBottom:28,display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                  <div>
                    <p style={{fontWeight:600}}>CIPHER Credits</p>
                    <p style={{color:'var(--muted)',fontSize:13}}>10 generations · no expiry</p>
                  </div>
                  <span style={{fontFamily:'var(--ff-display)',fontSize:28}}>$2.00</span>
                </div>

                <div style={{marginBottom:20}}>
                  <label style={{fontSize:13,color:'var(--muted)',display:'block',marginBottom:6}}>Email</label>
                  <input className="input" name="email" type="email" placeholder="you@example.com"
                    value={form.email} onChange={handleChange} />
                </div>
                <div style={{marginBottom:20}}>
                  <label style={{fontSize:13,color:'var(--muted)',display:'block',marginBottom:6}}>Card Number</label>
                  <input className="input" name="card" placeholder="1234 5678 9012 3456"
                    value={form.card} onChange={handleChange} />
                </div>
                <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:16,marginBottom:32}}>
                  <div>
                    <label style={{fontSize:13,color:'var(--muted)',display:'block',marginBottom:6}}>Expiry</label>
                    <input className="input" name="expiry" placeholder="MM/YY"
                      value={form.expiry} onChange={handleChange} />
                  </div>
                  <div>
                    <label style={{fontSize:13,color:'var(--muted)',display:'block',marginBottom:6}}>CVC</label>
                    <input className="input" name="cvc" placeholder="123"
                      value={form.cvc} onChange={handleChange} />
                  </div>
                </div>

                <button className="btn btn-primary" style={{width:'100%',fontSize:16,padding:'16px'}}
                  onClick={handlePay} disabled={loading}>
                  {loading ? <><div className="spinner" style={{borderTopColor:'#fff'}}/> Processing…</> : 'Pay $2.00'}
                </button>

                <p style={{textAlign:'center',fontSize:12,color:'var(--muted)',marginTop:16}}>
                  🔒 This is a demo. No real payment is processed.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}