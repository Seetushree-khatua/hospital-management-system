"use client"

import { Card } from "@/components/ui/card"

export default function MyPrescriptions() {
  const prescriptions = [
    {
      id: "RX001",
      medicine: "Aspirin",
      dosage: "500mg",
      frequency: "Twice daily",
      duration: "7 days",
      prescribedBy: "Dr. Ahmed Hassan",
      date: "2025-10-15",
    },
    {
      id: "RX002",
      medicine: "Vitamin D",
      dosage: "1000 IU",
      frequency: "Once daily",
      duration: "30 days",
      prescribedBy: "Dr. Sarah Johnson",
      date: "2025-10-18",
    },
  ]

  return (
    <div>
      <h2 className="text-2xl font-bold text-neutral-900 mb-6">My Prescriptions</h2>

      <div className="grid gap-4">
        {prescriptions.map((prescription) => (
          <Card key={prescription.id} className="p-4 bg-white">
            <div className="flex justify-between items-start">
              <div>
                <p className="font-semibold text-neutral-900">{prescription.medicine}</p>
                <p className="text-sm text-neutral-600">Rx ID: {prescription.id}</p>
                <p className="text-sm text-neutral-600">Dosage: {prescription.dosage}</p>
                <p className="text-sm text-neutral-600">Frequency: {prescription.frequency}</p>
                <p className="text-sm text-neutral-600">Duration: {prescription.duration}</p>
                <p className="text-sm text-neutral-600">Prescribed by: {prescription.prescribedBy}</p>
                <p className="text-sm text-neutral-600">Date: {prescription.date}</p>
              </div>
              <button className="px-4 py-2 bg-primary hover:bg-primary-dark text-white rounded-lg text-sm">
                Download
              </button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
