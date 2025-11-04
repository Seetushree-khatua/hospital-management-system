"use client"

import { Card } from "@/components/ui/card"

export default function DoctorAppointments() {
  const appointments = [
    { id: "A001", patientName: "John Doe", time: "10:00 AM", status: "Confirmed", notes: "Regular checkup" },
    { id: "A002", patientName: "Jane Smith", time: "11:30 AM", status: "Confirmed", notes: "Follow-up" },
    { id: "A003", patientName: "Mike Johnson", time: "02:00 PM", status: "Pending", notes: "New patient" },
  ]

  return (
    <div>
      <h2 className="text-2xl font-bold text-neutral-900 mb-6">Today's Appointments</h2>

      <div className="grid gap-4">
        {appointments.map((apt) => (
          <Card key={apt.id} className="p-4 bg-white">
            <div className="flex justify-between items-start">
              <div>
                <p className="font-semibold text-neutral-900">{apt.patientName}</p>
                <p className="text-sm text-neutral-600">Time: {apt.time}</p>
                <p className="text-sm text-neutral-600">Notes: {apt.notes}</p>
                <p
                  className={`text-sm font-medium mt-2 ${apt.status === "Confirmed" ? "text-success" : "text-warning"}`}
                >
                  {apt.status}
                </p>
              </div>
              <button className="px-4 py-2 bg-primary hover:bg-primary-dark text-white rounded-lg text-sm">
                View Details
              </button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
