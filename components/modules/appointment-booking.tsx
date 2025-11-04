"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

interface Appointment {
  id: string
  patientName: string
  patientId: string
  doctorName: string
  doctorId: string
  date: string
  time: string
  status: "confirmed" | "pending" | "cancelled" | "completed"
  reason?: string
}

export default function AppointmentBooking() {
  const [appointments, setAppointments] = useState<Appointment[]>([
    {
      id: "A001",
      patientName: "John Doe",
      patientId: "P001",
      doctorName: "Dr. Ahmed Hassan",
      doctorId: "D001",
      date: "2025-10-20",
      time: "10:00",
      status: "confirmed",
      reason: "Regular Checkup",
    },
    {
      id: "A002",
      patientName: "Jane Smith",
      patientId: "P002",
      doctorName: "Dr. Sarah Johnson",
      doctorId: "D002",
      date: "2025-10-21",
      time: "14:00",
      status: "pending",
      reason: "Consultation",
    },
  ])
  const [showForm, setShowForm] = useState(false)
  const [filterStatus, setFilterStatus] = useState<string>("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null)
  const [formData, setFormData] = useState({
    patientName: "",
    patientId: "",
    doctorName: "",
    doctorId: "",
    date: "",
    time: "",
    reason: "",
  })

  const doctors = [
    { id: "D001", name: "Dr. Ahmed Hassan" },
    { id: "D002", name: "Dr. Sarah Johnson" },
    { id: "D003", name: "Dr. Mike Brown" },
  ]

  const handleBookAppointment = () => {
    if (formData.patientName && formData.doctorName && formData.date && formData.time) {
      setAppointments([
        ...appointments,
        {
          id: `A${String(appointments.length + 1).padStart(3, "0")}`,
          ...formData,
          status: "pending",
        },
      ])
      setFormData({ patientName: "", patientId: "", doctorName: "", doctorId: "", date: "", time: "", reason: "" })
      setShowForm(false)
    }
  }

  const handleStatusChange = (appointmentId: string, newStatus: Appointment["status"]) => {
    setAppointments(appointments.map((apt) => (apt.id === appointmentId ? { ...apt, status: newStatus } : apt)))
  }

  const filteredAppointments = appointments.filter((apt) => {
    const matchesStatus = filterStatus === "all" || apt.status === filterStatus
    const matchesSearch =
      apt.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      apt.doctorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      apt.id.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesStatus && matchesSearch
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-success/20 text-success"
      case "pending":
        return "bg-warning/20 text-warning"
      case "cancelled":
        return "bg-danger/20 text-danger"
      case "completed":
        return "bg-primary/20 text-primary"
      default:
        return "bg-neutral-200 text-neutral-600"
    }
  }

  const stats = {
    total: appointments.length,
    confirmed: appointments.filter((a) => a.status === "confirmed").length,
    pending: appointments.filter((a) => a.status === "pending").length,
    completed: appointments.filter((a) => a.status === "completed").length,
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-neutral-900">Appointment Booking</h2>
        <Button onClick={() => setShowForm(!showForm)} className="bg-primary hover:bg-primary-dark text-white">
          {showForm ? "Cancel" : "New Appointment"}
        </Button>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-6">
        <Card className="p-4 bg-white">
          <p className="text-neutral-600 text-sm">Total Appointments</p>
          <p className="text-2xl font-bold text-primary mt-2">{stats.total}</p>
        </Card>
        <Card className="p-4 bg-white">
          <p className="text-neutral-600 text-sm">Confirmed</p>
          <p className="text-2xl font-bold text-success mt-2">{stats.confirmed}</p>
        </Card>
        <Card className="p-4 bg-white">
          <p className="text-neutral-600 text-sm">Pending</p>
          <p className="text-2xl font-bold text-warning mt-2">{stats.pending}</p>
        </Card>
        <Card className="p-4 bg-white">
          <p className="text-neutral-600 text-sm">Completed</p>
          <p className="text-2xl font-bold text-primary mt-2">{stats.completed}</p>
        </Card>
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
              placeholder="Patient ID"
              value={formData.patientId}
              onChange={(e) => setFormData({ ...formData, patientId: e.target.value })}
              className="px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <select
              value={formData.doctorName}
              onChange={(e) => {
                const selected = doctors.find((d) => d.name === e.target.value)
                setFormData({
                  ...formData,
                  doctorName: e.target.value,
                  doctorId: selected?.id || "",
                })
              }}
              className="px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="">Select Doctor</option>
              {doctors.map((doctor) => (
                <option key={doctor.id} value={doctor.name}>
                  {doctor.name}
                </option>
              ))}
            </select>
            <input
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <input
              type="time"
              value={formData.time}
              onChange={(e) => setFormData({ ...formData, time: e.target.value })}
              className="px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <input
              type="text"
              placeholder="Reason for Visit"
              value={formData.reason}
              onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
              className="px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary col-span-2"
            />
          </div>
          <Button onClick={handleBookAppointment} className="mt-4 w-full bg-success hover:bg-green-600 text-white">
            Book Appointment
          </Button>
        </Card>
      )}

      <div className="flex gap-4 mb-6">
        <Input
          type="text"
          placeholder="Search by patient, doctor, or ID..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 px-4 py-2 border border-neutral-300 rounded-lg"
        />
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
        >
          <option value="all">All Status</option>
          <option value="confirmed">Confirmed</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      <div className="grid gap-4">
        {filteredAppointments.length > 0 ? (
          filteredAppointments.map((apt) => (
            <Card key={apt.id} className="p-4 bg-white hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <p className="font-semibold text-neutral-900">{apt.patientName}</p>
                    <span className={`text-xs px-2 py-1 rounded-full capitalize ${getStatusColor(apt.status)}`}>
                      {apt.status}
                    </span>
                  </div>
                  <p className="text-sm text-neutral-600">ID: {apt.id}</p>
                  <p className="text-sm text-neutral-600">Doctor: {apt.doctorName}</p>
                  <p className="text-sm text-neutral-600">
                    Date & Time: {apt.date} at {apt.time}
                  </p>
                  {apt.reason && <p className="text-sm text-neutral-600">Reason: {apt.reason}</p>}
                </div>
                <div className="flex gap-2">
                  <Button
                    onClick={() => setSelectedAppointment(apt)}
                    className="bg-primary hover:bg-primary-dark text-white text-sm"
                  >
                    Details
                  </Button>
                  {apt.status === "pending" && (
                    <Button
                      onClick={() => handleStatusChange(apt.id, "confirmed")}
                      className="bg-success hover:bg-green-600 text-white text-sm"
                    >
                      Confirm
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          ))
        ) : (
          <Card className="p-8 bg-white text-center">
            <p className="text-neutral-600">No appointments found</p>
          </Card>
        )}
      </div>

      {selectedAppointment && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-md p-6 bg-white">
            <h3 className="text-xl font-bold text-neutral-900 mb-4">Appointment Details</h3>
            <div className="space-y-3 mb-6">
              <div>
                <p className="text-sm text-neutral-600">Appointment ID</p>
                <p className="font-medium text-neutral-900">{selectedAppointment.id}</p>
              </div>
              <div>
                <p className="text-sm text-neutral-600">Patient</p>
                <p className="font-medium text-neutral-900">{selectedAppointment.patientName}</p>
              </div>
              <div>
                <p className="text-sm text-neutral-600">Doctor</p>
                <p className="font-medium text-neutral-900">{selectedAppointment.doctorName}</p>
              </div>
              <div>
                <p className="text-sm text-neutral-600">Date & Time</p>
                <p className="font-medium text-neutral-900">
                  {selectedAppointment.date} at {selectedAppointment.time}
                </p>
              </div>
              {selectedAppointment.reason && (
                <div>
                  <p className="text-sm text-neutral-600">Reason</p>
                  <p className="font-medium text-neutral-900">{selectedAppointment.reason}</p>
                </div>
              )}
              <div>
                <p className="text-sm text-neutral-600">Status</p>
                <p className={`font-medium capitalize ${getStatusColor(selectedAppointment.status)}`}>
                  {selectedAppointment.status}
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              {selectedAppointment.status === "pending" && (
                <>
                  <Button
                    onClick={() => {
                      handleStatusChange(selectedAppointment.id, "confirmed")
                      setSelectedAppointment(null)
                    }}
                    className="flex-1 bg-success hover:bg-green-600 text-white"
                  >
                    Confirm
                  </Button>
                  <Button
                    onClick={() => {
                      handleStatusChange(selectedAppointment.id, "cancelled")
                      setSelectedAppointment(null)
                    }}
                    className="flex-1 bg-danger hover:bg-red-600 text-white"
                  >
                    Cancel
                  </Button>
                </>
              )}
              <Button
                onClick={() => setSelectedAppointment(null)}
                className="flex-1 bg-neutral-200 hover:bg-neutral-300 text-neutral-900"
              >
                Close
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}
