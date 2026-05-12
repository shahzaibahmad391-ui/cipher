import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AdminProvider, useAdmin } from './context/AdminContext'
import { CreditsProvider } from './context/CreditsContext'
import Landing from './pages/Landing'
import Pricing from './pages/Pricing'
import Checkout from './pages/Checkout'
import Success from './pages/Success'
import Studio from './pages/Studio'
import History from './pages/History'
import AdminLogin from './pages/admin/AdminLogin'
import AdminDashboard from './pages/admin/AdminDashboard'

function ProtectedAdmin({ children }) {
  const { isAdmin } = useAdmin()
  return isAdmin ? children : <Navigate to="/admin" replace />
}

export default function App() {
  return (
    <AdminProvider>
      <CreditsProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/success" element={<Success />} />
            <Route path="/studio" element={<Studio />} />
            <Route path="/history" element={<History />} />
            <Route path="/admin" element={<AdminLogin />} />
            <Route path="/admin/dashboard" element={
              <ProtectedAdmin><AdminDashboard /></ProtectedAdmin>
            } />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </CreditsProvider>
    </AdminProvider>
  )
}