"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import Sidebar from "@/components/layout/sidebar"
import AppointmentBooking from "@/components/modules/appointment-booking"
import PatientRegistration from "@/components/modules/patient-registration"
import BillingReceipts from "@/components/modules/billing-receipts"

interface ReceptionistDashboardProps {
  onLogout: () => void
}

export default function ReceptionistDashboard({ onLogout }: ReceptionistDashboardProps) {
  const [activeModule, setActiveModule] = useState("dashboard")

  const modules = [
    { id: "dashboard", label: "Dashboard", icon: "📊" },
    { id: "appointments", label: "Book Appointments", icon: "📅" },
    { id: "patients", label: "Register Patient", icon: "👤" },
    { id: "billing", label: "Billing", icon: "💰" },
  ]

  return (
    <div className="flex h-screen bg-neutral-50">
      <Sidebar
        modules={modules}
        activeModule={activeModule}
        onModuleChange={setActiveModule}
        userRole="Receptionist"
        onLogout={onLogout}
      />

      <main className="flex-1 overflow-auto">
        <div className="p-8">
          {activeModule === "dashboard" && (
            <div>
              <h1 className="text-3xl font-bold text-neutral-900 mb-8">Receptionist Dashboard</h1>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="p-6 bg-white">
                  <p className="text-neutral-600 text-sm">Appointments Today</p>
                  <p className="text-3xl font-bold text-primary mt-2">24</p>
                </Card>
                <Card className="p-6 bg-white">
                  <p className="text-neutral-600 text-sm">New Patients</p>
                  <p className="text-3xl font-bold text-success mt-2">12</p>
                </Card>
                <Card className="p-6 bg-white">
                  <p className="text-neutral-600 text-sm">Pending Bills</p>
                  <p className="text-3xl font-bold text-warning mt-2">8</p>
                </Card>
              </div>
            </div>
          )}
          {activeModule === "appointments" && <AppointmentBooking />}
          {activeModule === "patients" && <PatientRegistration />}
          {activeModule === "billing" && <BillingReceipts />}
        </div>
      </main>
    </div>
  )
}
