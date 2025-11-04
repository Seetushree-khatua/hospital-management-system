"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

const API = process.env.NEXT_PUBLIC_API_URL // 👈 AWS API Gateway URL

export default function PatientRegistration() {
  const [patients, setPatients] = useState<any[]>([])
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", dob: "" })

  // ✅ Fetch patients from AWS DynamoDB
  useEffect(() => {
    async function fetchPatients() {
      try {
        const res = await fetch(`${API}/patients`)
        const data = await res.json()
        setPatients(data)
      } catch (err) {
        console.error("Error fetching patients:", err)
      }
    }
    fetchPatients()
  }, [])

  // ✅ Register patient to AWS DynamoDB
  const handleRegisterPatient = async () => {
    if (formData.name && formData.email && formData.phone) {
      const newPatient = {
        patientId: `P${Date.now()}`, // unique ID
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        dob: formData.dob,
        registeredDate: new Date().toISOString().split("T")[0],
      }

      try {
        const res = await fetch(`${API}/patients`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newPatient),
        })

        if (res.ok) {
          alert("✅ Patient registered successfully!")
          setPatients([...patients, newPatient])
          setFormData({ name: "", email: "", phone: "", dob: "" })
          setShowForm(false)
        } else {
          alert("❌ Failed to register patient.")
        }
      } catch (err) {
        console.error("Error adding patient:", err)
        alert("⚠️ Network error while adding patient.")
      }
    } else {
      alert("Please fill all required fields.")
    }
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-neutral-900">Patient Registration</h2>
        <Button onClick={() => setShowForm(!showForm)} className="bg-primary hover:bg-primary-dark text-white">
          {showForm ? "Cancel" : "Register Patient"}
        </Button>
      </div>

      {showForm && (
        <Card className="p-6 mb-6 bg-white">
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Full Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <input
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <input
              type="tel"
              placeholder="Phone"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <input
              type="date"
              value={formData.dob}
              onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
              className="px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <Button onClick={handleRegisterPatient} className="mt-4 w-full bg-success hover:bg-green-600 text-white">
            Register Patient
          </Button>
        </Card>
      )}

      <div className="grid gap-4">
        {patients.length === 0 ? (
          <p className="text-neutral-600">No patients found.</p>
        ) : (
          patients.map((patient) => (
            <Card key={patient.patientId} className="p-4 bg-white">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-semibold text-neutral-900">{patient.name}</p>
                  <p className="text-sm text-neutral-600">Patient ID: {patient.patientId}</p>
                  <p className="text-sm text-neutral-600">Email: {patient.email}</p>
                  <p className="text-sm text-neutral-600">Phone: {patient.phone}</p>
                  <p className="text-sm text-neutral-600">Registered: {patient.registeredDate}</p>
                </div>
                <Button className="bg-primary hover:bg-primary-dark text-white text-sm">View Profile</Button>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}

