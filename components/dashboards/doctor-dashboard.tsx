"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import Sidebar from "@/components/layout/sidebar"
import DoctorAppointments from "@/components/modules/doctor-appointments"
import PatientRecords from "@/components/modules/patient-records"
import PrescriptionManagement from "@/components/modules/prescription-management"

interface DoctorDashboardProps {
  onLogout: () => void
}

export default function DoctorDashboard({ onLogout }: DoctorDashboardProps) {
  const [activeModule, setActiveModule] = useState("dashboard")

  const modules = [
    { id: "dashboard", label: "Dashboard", icon: "📊" },
    { id: "appointments", label: "My Appointments", icon: "📅" },
    { id: "patients", label: "Patient Records", icon: "📋" },
    { id: "prescriptions", label: "Prescriptions", icon: "💊" },
  ]

  return (
    <div className="flex h-screen bg-neutral-50">
      <Sidebar
        modules={modules}
        activeModule={activeModule}
        onModuleChange={setActiveModule}
        userRole="Doctor"
        onLogout={onLogout}
      />

      <main className="flex-1 overflow-auto">
        <div className="p-8">
          {activeModule === "dashboard" && (
            <div>
              <h1 className="text-3xl font-bold text-neutral-900 mb-8">Doctor Dashboard</h1>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="p-6 bg-white">
                  <p className="text-neutral-600 text-sm">Today's Appointments</p>
                  <p className="text-3xl font-bold text-primary mt-2">8</p>
                </Card>
                <Card className="p-6 bg-white">
                  <p className="text-neutral-600 text-sm">Pending Prescriptions</p>
                  <p className="text-3xl font-bold text-warning mt-2">5</p>
                </Card>
                <Card className="p-6 bg-white">
                  <p className="text-neutral-600 text-sm">Total Patients</p>
                  <p className="text-3xl font-bold text-success mt-2">156</p>
                </Card>
              </div>
            </div>
          )}
          {activeModule === "appointments" && <DoctorAppointments />}
          {activeModule === "patients" && <PatientRecords />}
          {activeModule === "prescriptions" && <PrescriptionManagement />}
        </div>
      </main>
    </div>
  )
}
