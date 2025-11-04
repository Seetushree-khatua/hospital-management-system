"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

interface Doctor {
  id: string
  name: string
  specialization: string
  email: string
  phone: string
  licenseNumber?: string
  availability: "available" | "busy" | "off"
  schedule?: { day: string; startTime: string; endTime: string }[]
}

export default function DoctorManagement() {
  const [doctors, setDoctors] = useState<Doctor[]>([
    {
      id: "D001",
      name: "Dr. Ahmed Hassan",
      specialization: "Cardiology",
      email: "ahmed@hospital.com",
      phone: "555-0201",
      licenseNumber: "LIC001",
      availability: "available",
      schedule: [
        { day: "Monday", startTime: "09:00", endTime: "17:00" },
        { day: "Wednesday", startTime: "09:00", endTime: "17:00" },
        { day: "Friday", startTime: "09:00", endTime: "17:00" },
      ],
    },
    {
      id: "D002",
      name: "Dr. Sarah Johnson",
      specialization: "Neurology",
      email: "sarah@hospital.com",
      phone: "555-0202",
      licenseNumber: "LIC002",
      availability: "available",
      schedule: [
        { day: "Tuesday", startTime: "10:00", endTime: "18:00" },
        { day: "Thursday", startTime: "10:00", endTime: "18:00" },
      ],
    },
  ])
  const [showForm, setShowForm] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    specialization: "",
    email: "",
    phone: "",
    licenseNumber: "",
  })

  const handleAddDoctor = () => {
    if (formData.name && formData.specialization && formData.email) {
      setDoctors([
        ...doctors,
        {
          id: `D${String(doctors.length + 1).padStart(3, "0")}`,
          ...formData,
          availability: "available",
          schedule: [],
        },
      ])
      setFormData({ name: "", specialization: "", email: "", phone: "", licenseNumber: "" })
      setShowForm(false)
    }
  }

  const filteredDoctors = doctors.filter(
    (doctor) =>
      doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctor.id.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case "available":
        return "bg-success/20 text-success"
      case "busy":
        return "bg-warning/20 text-warning"
      case "off":
        return "bg-neutral-200 text-neutral-600"
      default:
        return "bg-neutral-200 text-neutral-600"
    }
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-neutral-900">Doctor Management</h2>
        <Button onClick={() => setShowForm(!showForm)} className="bg-primary hover:bg-primary-dark text-white">
          {showForm ? "Cancel" : "Add Doctor"}
        </Button>
      </div>

      <div className="mb-6">
        <Input
          type="text"
          placeholder="Search by name, specialization, or ID..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-2 border border-neutral-300 rounded-lg"
        />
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
              type="text"
              placeholder="Specialization"
              value={formData.specialization}
              onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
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
              type="text"
              placeholder="License Number"
              value={formData.licenseNumber}
              onChange={(e) => setFormData({ ...formData, licenseNumber: e.target.value })}
              className="px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary col-span-2"
            />
          </div>
          <Button onClick={handleAddDoctor} className="mt-4 w-full bg-success hover:bg-green-600 text-white">
            Save Doctor
          </Button>
        </Card>
      )}

      <div className="grid gap-4">
        {filteredDoctors.length > 0 ? (
          filteredDoctors.map((doctor) => (
            <Card key={doctor.id} className="p-4 bg-white hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <p className="font-semibold text-neutral-900">{doctor.name}</p>
                    <span
                      className={`text-xs px-2 py-1 rounded-full capitalize ${getAvailabilityColor(doctor.availability)}`}
                    >
                      {doctor.availability}
                    </span>
                  </div>
                  <p className="text-sm text-neutral-600">ID: {doctor.id}</p>
                  <p className="text-sm text-neutral-600">Specialization: {doctor.specialization}</p>
                  <p className="text-sm text-neutral-600">Email: {doctor.email}</p>
                  <p className="text-sm text-neutral-600">Phone: {doctor.phone}</p>
                  {doctor.licenseNumber && <p className="text-sm text-neutral-600">License: {doctor.licenseNumber}</p>}
                </div>
                <Button
                  onClick={() => setSelectedDoctor(doctor)}
                  className="bg-primary hover:bg-primary-dark text-white text-sm"
                >
                  View Details
                </Button>
              </div>
            </Card>
          ))
        ) : (
          <Card className="p-8 bg-white text-center">
            <p className="text-neutral-600">No doctors found</p>
          </Card>
        )}
      </div>

      {selectedDoctor && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-md p-6 bg-white max-h-96 overflow-y-auto">
            <h3 className="text-xl font-bold text-neutral-900 mb-4">Doctor Details</h3>
            <div className="space-y-3 mb-6">
              <div>
                <p className="text-sm text-neutral-600">Name</p>
                <p className="font-medium text-neutral-900">{selectedDoctor.name}</p>
              </div>
              <div>
                <p className="text-sm text-neutral-600">Doctor ID</p>
                <p className="font-medium text-neutral-900">{selectedDoctor.id}</p>
              </div>
              <div>
                <p className="text-sm text-neutral-600">Specialization</p>
                <p className="font-medium text-neutral-900">{selectedDoctor.specialization}</p>
              </div>
              <div>
                <p className="text-sm text-neutral-600">Email</p>
                <p className="font-medium text-neutral-900">{selectedDoctor.email}</p>
              </div>
              <div>
                <p className="text-sm text-neutral-600">Phone</p>
                <p className="font-medium text-neutral-900">{selectedDoctor.phone}</p>
              </div>
              {selectedDoctor.licenseNumber && (
                <div>
                  <p className="text-sm text-neutral-600">License Number</p>
                  <p className="font-medium text-neutral-900">{selectedDoctor.licenseNumber}</p>
                </div>
              )}
              <div>
                <p className="text-sm text-neutral-600 mb-2">Schedule</p>
                {selectedDoctor.schedule && selectedDoctor.schedule.length > 0 ? (
                  <div className="space-y-1">
                    {selectedDoctor.schedule.map((slot, idx) => (
                      <p key={idx} className="text-sm text-neutral-700">
                        {slot.day}: {slot.startTime} - {slot.endTime}
                      </p>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-neutral-600">No schedule set</p>
                )}
              </div>
            </div>
            <Button
              onClick={() => setSelectedDoctor(null)}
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
