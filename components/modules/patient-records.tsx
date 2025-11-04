"use client"

import { Card } from "@/components/ui/card"

export default function PatientRecords() {
  const records = [
    { id: "P001", name: "John Doe", lastVisit: "2025-10-15", diagnosis: "Hypertension", treatment: "Medication" },
    { id: "P002", name: "Jane Smith", lastVisit: "2025-10-18", diagnosis: "Migraine", treatment: "Therapy" },
  ]

  return (
    <div>
      <h2 className="text-2xl font-bold text-neutral-900 mb-6">Patient Records</h2>

      <div className="grid gap-4">
        {records.map((record) => (
          <Card key={record.id} className="p-4 bg-white">
            <div className="flex justify-between items-start">
              <div>
                <p className="font-semibold text-neutral-900">{record.name}</p>
                <p className="text-sm text-neutral-600">Patient ID: {record.id}</p>
                <p className="text-sm text-neutral-600">Last Visit: {record.lastVisit}</p>
                <p className="text-sm text-neutral-600">Diagnosis: {record.diagnosis}</p>
                <p className="text-sm text-neutral-600">Treatment: {record.treatment}</p>
              </div>
              <button className="px-4 py-2 bg-primary hover:bg-primary-dark text-white rounded-lg text-sm">
                View Full Record
              </button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
