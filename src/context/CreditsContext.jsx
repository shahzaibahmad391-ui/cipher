import { createContext, useContext, useState } from 'react'

const CreditsContext = createContext()

export function CreditsProvider({ children }) {
  const [credits, setCredits] = useState(() => {
    const s = localStorage.getItem('cipher_credits')
    return s ? parseInt(s) : 0
  })

  function addCredits(n) {
    const next = credits + n
    localStorage.setItem('cipher_credits', next)
    setCredits(next)
  }

  function spendCredit() {
    if (credits <= 0) return false
    const next = credits - 1
    localStorage.setItem('cipher_credits', next)
    setCredits(next)
    return true
  }

  function grantCredits(n) {
    addCredits(n)
  }

  return (
    <CreditsContext.Provider value={{ credits, addCredits, spendCredit, grantCredits }}>
      {children}
    </CreditsContext.Provider>
  )
}

export function useCredits() {
  return useContext(CreditsContext)
}