"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import Sidebar from "@/components/layout/sidebar"
import Header from "@/components/layout/header"
import PatientManagement from "@/components/modules/patient-management"
import DoctorManagement from "@/components/modules/doctor-management"
import AppointmentManagement from "@/components/modules/appointment-management"
import PharmacyManagement from "@/components/modules/pharmacy-management"
import BillingManagement from "@/components/modules/billing-management"
import ReportsAnalytics from "@/components/modules/reports-analytics"

interface AdminDashboardProps {
  onLogout: () => void
}

export default function AdminDashboard({ onLogout }: AdminDashboardProps) {
  const [activeModule, setActiveModule] = useState("dashboard")

  const modules = [
    { id: "dashboard", label: "Dashboard", icon: "📊" },
    { id: "patients", label: "Patients", icon: "👥" },
    { id: "doctors", label: "Doctors", icon: "👨‍⚕️" },
    { id: "appointments", label: "Appointments", icon: "📅" },
    { id: "pharmacy", label: "Pharmacy", icon: "💊" },
    { id: "billing", label: "Billing", icon: "💰" },
    { id: "reports", label: "Reports", icon: "📈" },
  ]

  const getModuleTitle = () => {
    const module = modules.find((m) => m.id === activeModule)
    return module?.label || "Dashboard"
  }

  return (
    <div className="flex h-screen bg-neutral-50">
      <Sidebar
        modules={modules}
        activeModule={activeModule}
        onModuleChange={setActiveModule}
        userRole="Admin"
        onLogout={onLogout}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title={getModuleTitle()} onLogout={onLogout} />

        <main className="flex-1 overflow-auto">
          <div className="p-8">
            {activeModule === "dashboard" && (
              <div>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <Card className="p-6 bg-white">
                    <p className="text-neutral-600 text-sm">Total Patients</p>
                    <p className="text-3xl font-bold text-primary mt-2">1,234</p>
                  </Card>
                  <Card className="p-6 bg-white">
                    <p className="text-neutral-600 text-sm">Total Doctors</p>
                    <p className="text-3xl font-bold text-success mt-2">45</p>
                  </Card>
                  <Card className="p-6 bg-white">
                    <p className="text-neutral-600 text-sm">Today's Appointments</p>
                    <p className="text-3xl font-bold text-warning mt-2">28</p>
                  </Card>
                  <Card className="p-6 bg-white">
                    <p className="text-neutral-600 text-sm">Monthly Revenue</p>
                    <p className="text-3xl font-bold text-danger mt-2">$45.2K</p>
                  </Card>
                </div>
              </div>
            )}
            {activeModule === "patients" && <PatientManagement />}
            {activeModule === "doctors" && <DoctorManagement />}
            {activeModule === "appointments" && <AppointmentManagement />}
            {activeModule === "pharmacy" && <PharmacyManagement />}
            {activeModule === "billing" && <BillingManagement />}
            {activeModule === "reports" && <ReportsAnalytics />}
          </div>
        </main>
      </div>
    </div>
  )
}
