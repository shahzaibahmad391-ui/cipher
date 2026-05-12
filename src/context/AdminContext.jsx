import { createContext, useContext, useState } from 'react'

const AdminContext = createContext()

const ADMIN_PASSWORD = 'cipher2026'

export function AdminProvider({ children }) {
  const [isAdmin, setIsAdmin] = useState(() => localStorage.getItem('cipher_admin') === 'true')

  function login(pw) {
    if (pw === ADMIN_PASSWORD) {
      localStorage.setItem('cipher_admin', 'true')
      setIsAdmin(true)
      return true
    }
    return false
  }

  function logout() {
    localStorage.removeItem('cipher_admin')
    setIsAdmin(false)
  }

  return (
    <AdminContext.Provider value={{ isAdmin, login, logout }}>
      {children}
    </AdminContext.Provider>
  )
}

export function useAdmin() {
  return useContext(AdminContext)
}