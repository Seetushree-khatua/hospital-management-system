"use client"
import { AuthProvider, useAuth } from "@/lib/auth-context"
import LoginPage from "@/components/auth/login-page"
import AdminDashboard from "@/components/dashboards/admin-dashboard"
import DoctorDashboard from "@/components/dashboards/doctor-dashboard"
import ReceptionistDashboard from "@/components/dashboards/receptionist-dashboard"
import PatientDashboard from "@/components/dashboards/patient-dashboard"

function DashboardRouter() {
  const { isLoggedIn, user, logout } = useAuth()

  if (!isLoggedIn || !user) {
    return <LoginPage />
  }

  return (
    <div>
      {user.role === "admin" && <AdminDashboard onLogout={logout} />}
      {user.role === "doctor" && <DoctorDashboard onLogout={logout} />}
      {user.role === "receptionist" && <ReceptionistDashboard onLogout={logout} />}
      {user.role === "patient" && <PatientDashboard onLogout={logout} />}
    </div>
  )
}

export default function Home() {
  return (
    <AuthProvider>
      <DashboardRouter />
    </AuthProvider>
  )
}
