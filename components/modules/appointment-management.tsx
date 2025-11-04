"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function AppointmentManagement() {
  const [appointments, setAppointments] = useState([
    {
      id: "A001",
      patientName: "John Doe",
      doctorName: "Dr. Ahmed Hassan",
      date: "2025-10-20",
      time: "10:00 AM",
      status: "Confirmed",
    },
    {
      id: "A002",
      patientName: "Jane Smith",
      doctorName: "Dr. Sarah Johnson",
      date: "2025-10-20",
      time: "02:00 PM",
      status: "Pending",
    },
  ])

  const updateStatus = (id: string, newStatus: string) => {
    setAppointments(appointments.map((apt) => (apt.id === id ? { ...apt, status: newStatus } : apt)))
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-neutral-900 mb-6">Appointment Management</h2>

      <div className="grid gap-4">
        {appointments.map((appointment) => (
          <Card key={appointment.id} className="p-4 bg-white">
            <div className="flex justify-between items-start">
              <div>
                <p className="font-semibold text-neutral-900">{appointment.patientName}</p>
                <p className="text-sm text-neutral-600">Doctor: {appointment.doctorName}</p>
                <p className="text-sm text-neutral-600">
                  Date & Time: {appointment.date} at {appointment.time}
                </p>
                <p
                  className={`text-sm font-medium mt-2 ${appointment.status === "Confirmed" ? "text-success" : "text-warning"}`}
                >
                  Status: {appointment.status}
                </p>
              </div>
              <div className="space-y-2">
                <Button
                  onClick={() => updateStatus(appointment.id, "Confirmed")}
                  className="bg-success hover:bg-green-600 text-white text-sm"
                >
                  Confirm
                </Button>
                <Button
                  onClick={() => updateStatus(appointment.id, "Cancelled")}
                  className="bg-danger hover:bg-red-600 text-white text-sm"
                >
                  Cancel
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
