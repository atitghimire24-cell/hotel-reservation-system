import { Navigate, Outlet } from 'react-router-dom'

const AdminRoute = () => {
  const token = localStorage.getItem('token')
  const role = localStorage.getItem('role')

  // Not logged in
  if (!token) {
    return <Navigate to="/login" />
  }

  // Not an admin
  if (role !== 'admin') {
    return <Navigate to="/" />
  }

  // ✅ Admin
  return <Outlet />
}

export default AdminRoute