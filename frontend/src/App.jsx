import { Routes, Route, Navigate, useLocation } from 'react-router-dom'  // ✅ added useLocation
import { useAuth } from './hooks/useauth'
import Navbar from './components/common/Navbar'
import Footer from './components/common/Footer'
import LoadingSpinner from './components/common/LoadingSpinner'

import Rooms from './pages/Rooms'
import Booking from './pages/Booking'
import MyBookings from './pages/MyBookings'

import HomePage from './pages/Homepage'
import HotelsPage from './pages/HotelsPage'

import Login from './components/auth/Login'
import Register from './components/auth/Register'

import PaymentSuccess from './pages/PaymentSuccess'
import PaymentFailure from './pages/PaymentFailure'

import AdminDashboard from './pages/admin/AdminDashboard'
import ManageBookings from './pages/admin/ManageBooking'
import ManageRooms from './pages/admin/ManageRoom'
import AdminRoute from './pages/admin/AdminRoute'
import ManageUsers from './pages/admin/ManageUsers'

function App() {
  const { user, loading } = useAuth()
  const location = useLocation()  // ✅ get current page

  // ✅ Hide navbar and footer on admin pages
  const isAdminPage = location.pathname.startsWith('/admin')

  if (loading) {
    return <LoadingSpinner />
  }

  return (
    <div className="min-h-screen flex flex-col">
      {!isAdminPage && <Navbar />}  {/* ✅ hide on admin */}
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/hotels" element={<HotelsPage />} />
          <Route path="/booking/:id" element={<Booking />} />
          <Route path="/bookings" element={<MyBookings />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={!user ? <Register /> : <Navigate to="/" />} />
          <Route path="/rooms" element={<Rooms />} />
          <Route path="/payment/success" element={<PaymentSuccess />} />
          <Route path="/payment/failure" element={<PaymentFailure />} />

          <Route path="/admin" element={<AdminRoute />}>
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="rooms" element={<ManageRooms />} />
            <Route path="bookings" element={<ManageBookings />} />
            <Route path="users" element={<ManageUsers />} /> 
          </Route>
        </Routes>
      </main>
      {!isAdminPage && <Footer />}  {/* ✅ hide on admin */}
    </div>
  )
}

export default App