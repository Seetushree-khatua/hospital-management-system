"use client"



import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

interface Patient {
  patientId: string
  name: string
  email: string
  phone: string
  dob: string
  gender?: string
  address?: string
  status: "active" | "inactive"
}

// ✅ Your deployed API Gateway endpoint
const API = "https://x55ws1uf5a.execute-api.ap-south-1.amazonaws.com/prod"

export default function PatientManagement() {
  const [patients, setPatients] = useState<Patient[]>([])
  const [showForm, setShowForm] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    dob: "",
    gender: "",
    address: "",
  })

  // ✅ Fetch all patients from DynamoDB via API Gateway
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

  // ✅ Add new patient to DynamoDB
  const handleAddPatient = async () => {
    if (formData.name && formData.email && formData.phone) {
      const newPatient: Patient = {
        patientId: `P${Date.now()}`,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        dob: formData.dob,
        gender: formData.gender,
        address: formData.address,
        status: "active",
      }

      try {
        const res = await fetch(`${API}/patients`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newPatient),
        })

        if (res.ok) {
          alert("✅ Patient added successfully!")
          setPatients([...patients, newPatient])
          setFormData({ name: "", email: "", phone: "", dob: "", gender: "", address: "" })
          setShowForm(false)
        } else {
          alert("❌ Failed to add patient.")
        }
      } catch (err) {
        console.error("Error adding patient:", err)
      }
    } else {
      alert("⚠️ Please fill in all required fields (name, email, phone).")
    }
  }

  // ✅ Filter search results
  const filteredPatients = patients.filter(
    (p) =>
      p.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.patientId?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.email?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-neutral-900">Patient Management</h2>
        <Button onClick={() => setShowForm(!showForm)} className="bg-primary hover:bg-primary-dark text-white">
          {showForm ? "Cancel" : "Add Patient"}
        </Button>
      </div>

      {/* Search */}
      <div className="mb-6">
        <Input
          type="text"
          placeholder="Search by name, ID, or email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-2 border border-neutral-300 rounded-lg"
        />
      </div>

      {/* Add Patient Form */}
      {showForm && (
        <Card className="p-6 mb-6 bg-white">
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Full Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="px-4 py-2 border border-neutral-300 rounded-lg"
            />
            <input
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="px-4 py-2 border border-neutral-300 rounded-lg"
            />
            <input
              type="tel"
              placeholder="Phone"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="px-4 py-2 border border-neutral-300 rounded-lg"
            />
            <input
              type="date"
              value={formData.dob}
              onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
              className="px-4 py-2 border border-neutral-300 rounded-lg"
            />
            <select
              value={formData.gender}
              onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
              className="px-4 py-2 border border-neutral-300 rounded-lg"
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
            <input
              type="text"
              placeholder="Address"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              className="px-4 py-2 border border-neutral-300 rounded-lg"
            />
          </div>
          <Button onClick={handleAddPatient} className="mt-4 w-full bg-success hover:bg-green-600 text-white">
            Save Patient
          </Button>
        </Card>
      )}

      {/* Patient List */}
      <div className="grid gap-4">
        {filteredPatients.length > 0 ? (
          filteredPatients.map((p) => (
            <Card key={p.patientId} className="p-4 bg-white hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <p className="font-semibold text-neutral-900">{p.name}</p>
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        p.status === "active" ? "bg-success/20 text-success" : "bg-neutral-200 text-neutral-600"
                      }`}
                    >
                      {p.status}
                    </span>
                  </div>
                  <p className="text-sm text-neutral-600">ID: {p.patientId}</p>
                  <p className="text-sm text-neutral-600">Email: {p.email}</p>
                  <p className="text-sm text-neutral-600">Phone: {p.phone}</p>
                </div>
                <div className="flex gap-2">
                  <Button
                    onClick={() => setSelectedPatient(p)}
                    className="bg-primary hover:bg-primary-dark text-white text-sm"
                  >
                    View
                  </Button>
                </div>
              </div>
            </Card>
          ))
        ) : (
          <Card className="p-8 bg-white text-center">
            <p className="text-neutral-600">No patients found</p>
          </Card>
        )}
      </div>

      {/* Patient Details Modal */}
      {selectedPatient && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-md p-6 bg-white">
            <h3 className="text-xl font-bold text-neutral-900 mb-4">Patient Details</h3>
            <div className="space-y-3 mb-6">
              <p><strong>Name:</strong> {selectedPatient.name}</p>
              <p><strong>ID:</strong> {selectedPatient.patientId}</p>
              <p><strong>Email:</strong> {selectedPatient.email}</p>
              <p><strong>Phone:</strong> {selectedPatient.phone}</p>
              <p><strong>DOB:</strong> {selectedPatient.dob}</p>
              <p><strong>Gender:</strong> {selectedPatient.gender}</p>
              <p><strong>Address:</strong> {selectedPatient.address}</p>
            </div>
            <Button
              onClick={() => setSelectedPatient(null)}
              className="w-full bg-neutral-200 hover:bg-neutral-300 text-neutral-900"
            >
              Close
            </Button>
          </Card>
        </div>
      )}
    </div>
  )
}



