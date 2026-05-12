import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid var(--border)',
      padding: '40px 48px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: 16,
      position: 'relative',
      zIndex: 1
    }}>
      <span style={{fontFamily:'var(--ff-display)',fontSize:22,background:'linear-gradient(135deg,var(--violet),var(--pink))',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>CIPHER</span>
      <div style={{display:'flex',gap:24,fontSize:13,color:'var(--muted)'}}>
        <Link to="/pricing" style={{color:'var(--muted)'}}>Pricing</Link>
        <Link to="/studio" style={{color:'var(--muted)'}}>Studio</Link>
        <Link to="/admin" style={{color:'var(--muted)'}}>Admin</Link>
      </div>
      <p style={{fontSize:13,color:'var(--muted)'}}>© 2026 CIPHER. All rights reserved.</p>
    </footer>
  )
}