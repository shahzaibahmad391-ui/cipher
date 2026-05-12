import { Link, useNavigate } from 'react-router-dom'
import { useCredits } from '../context/CreditsContext'

export default function Navbar() {
  const { credits } = useCredits()
  const nav = useNavigate()

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">CIPHER</Link>
      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/studio">Studio</Link>
        <Link to="/history">History</Link>
        <Link to="/pricing">Pricing</Link>
        {credits > 0 && (
          <span className="badge badge-violet">{credits} credits</span>
        )}
        <button className="btn btn-primary" style={{padding:'8px 20px',fontSize:'13px'}} onClick={() => nav('/pricing')}>
          Get Credits
        </button>
      </div>
    </nav>
  )
}