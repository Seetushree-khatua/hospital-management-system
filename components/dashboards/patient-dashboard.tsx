"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import Sidebar from "@/components/layout/sidebar"
import MyAppointments from "@/components/modules/my-appointments"
import MyPrescriptions from "@/components/modules/my-prescriptions"
import MyBills from "@/components/modules/my-bills"

interface PatientDashboardProps {
  onLogout: () => void
}

export default function PatientDashboard({ onLogout }: PatientDashboardProps) {
  const [activeModule, setActiveModule] = useState("dashboard")

  const modules = [
    { id: "dashboard", label: "Dashboard", icon: "📊" },
    { id: "appointments", label: "My Appointments", icon: "📅" },
    { id: "prescriptions", label: "Prescriptions", icon: "💊" },
    { id: "bills", label: "Bills", icon: "💰" },
  ]

  return (
    <div className="flex h-screen bg-neutral-50">
      <Sidebar
        modules={modules}
        activeModule={activeModule}
        onModuleChange={setActiveModule}
        userRole="Patient"
        onLogout={onLogout}
      />

      <main className="flex-1 overflow-auto">
        <div className="p-8">
          {activeModule === "dashboard" && (
            <div>
              <h1 className="text-3xl font-bold text-neutral-900 mb-8">Patient Dashboard</h1>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="p-6 bg-white">
                  <p className="text-neutral-600 text-sm">Upcoming Appointments</p>
                  <p className="text-3xl font-bold text-primary mt-2">2</p>
                </Card>
                <Card className="p-6 bg-white">
                  <p className="text-neutral-600 text-sm">Active Prescriptions</p>
                  <p className="text-3xl font-bold text-success mt-2">3</p>
                </Card>
                <Card className="p-6 bg-white">
                  <p className="text-neutral-600 text-sm">Pending Bills</p>
                  <p className="text-3xl font-bold text-warning mt-2">1</p>
                </Card>
              </div>
            </div>
          )}
          {activeModule === "appointments" && <MyAppointments />}
          {activeModule === "prescriptions" && <MyPrescriptions />}
          {activeModule === "bills" && <MyBills />}
        </div>
      </main>
    </div>
  )
}
