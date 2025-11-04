"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function PrescriptionManagement() {
  const [prescriptions, setPrescriptions] = useState([
    {
      id: "RX001",
      patientName: "John Doe",
      medicine: "Aspirin",
      dosage: "500mg",
      frequency: "Twice daily",
      duration: "7 days",
    },
    {
      id: "RX002",
      patientName: "Jane Smith",
      medicine: "Amoxicillin",
      dosage: "250mg",
      frequency: "Three times daily",
      duration: "10 days",
    },
  ])
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({ patientName: "", medicine: "", dosage: "", frequency: "", duration: "" })

  const handleAddPrescription = () => {
    if (formData.patientName && formData.medicine) {
      setPrescriptions([
        ...prescriptions,
        { id: `RX${String(prescriptions.length + 1).padStart(3, "0")}`, ...formData },
      ])
      setFormData({ patientName: "", medicine: "", dosage: "", frequency: "", duration: "" })
      setShowForm(false)
    }
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-neutral-900">Prescriptions</h2>
        <Button onClick={() => setShowForm(!showForm)} className="bg-primary hover:bg-primary-dark text-white">
          {showForm ? "Cancel" : "New Prescription"}
        </Button>
      </div>

      {showForm && (
        <Card className="p-6 mb-6 bg-white">
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Patient Name"
              value={formData.patientName}
              onChange={(e) => setFormData({ ...formData, patientName: e.target.value })}
              className="px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <input
              type="text"
              placeholder="Medicine Name"
              value={formData.medicine}
              onChange={(e) => setFormData({ ...formData, medicine: e.target.value })}
              className="px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <input
              type="text"
              placeholder="Dosage"
              value={formData.dosage}
              onChange={(e) => setFormData({ ...formData, dosage: e.target.value })}
              className="px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <input
              type="text"
              placeholder="Frequency"
              value={formData.frequency}
              onChange={(e) => setFormData({ ...formData, frequency: e.target.value })}
              className="px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <input
              type="text"
              placeholder="Duration"
              value={formData.duration}
              onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
              className="px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary col-span-2"
            />
          </div>
          <Button onClick={handleAddPrescription} className="mt-4 w-full bg-success hover:bg-green-600 text-white">
            Save Prescription
          </Button>
        </Card>
      )}

      <div className="grid gap-4">
        {prescriptions.map((prescription) => (
          <Card key={prescription.id} className="p-4 bg-white">
            <div className="flex justify-between items-start">
              <div>
                <p className="font-semibold text-neutral-900">{prescription.patientName}</p>
                <p className="text-sm text-neutral-600">Rx ID: {prescription.id}</p>
                <p className="text-sm text-neutral-600">Medicine: {prescription.medicine}</p>
                <p className="text-sm text-neutral-600">Dosage: {prescription.dosage}</p>
                <p className="text-sm text-neutral-600">Frequency: {prescription.frequency}</p>
                <p className="text-sm text-neutral-600">Duration: {prescription.duration}</p>
              </div>
              <Button className="bg-primary hover:bg-primary-dark text-white text-sm">Print</Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
