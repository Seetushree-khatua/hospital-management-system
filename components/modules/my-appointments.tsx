"use client"

import { Card } from "@/components/ui/card"

export default function MyAppointments() {
  const appointments = [
    {
      id: "A001",
      doctorName: "Dr. Ahmed Hassan",
      date: "2025-10-25",
      time: "10:00 AM",
      status: "Confirmed",
      specialization: "Cardiology",
    },
    {
      id: "A002",
      doctorName: "Dr. Sarah Johnson",
      date: "2025-11-05",
      time: "02:00 PM",
      status: "Scheduled",
      specialization: "Neurology",
    },
  ]

  return (
    <div>
      <h2 className="text-2xl font-bold text-neutral-900 mb-6">My Appointments</h2>

      <div className="grid gap-4">
        {appointments.map((apt) => (
          <Card key={apt.id} className="p-4 bg-white">
            <div className="flex justify-between items-start">
              <div>
                <p className="font-semibold text-neutral-900">{apt.doctorName}</p>
                <p className="text-sm text-neutral-600">Specialization: {apt.specialization}</p>
                <p className="text-sm text-neutral-600">
                  Date & Time: {apt.date} at {apt.time}
                </p>
                <p
                  className={`text-sm font-medium mt-2 ${apt.status === "Confirmed" ? "text-success" : "text-warning"}`}
                >
                  Status: {apt.status}
                </p>
              </div>
              <button className="px-4 py-2 bg-primary hover:bg-primary-dark text-white rounded-lg text-sm">
                Reschedule
              </button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
