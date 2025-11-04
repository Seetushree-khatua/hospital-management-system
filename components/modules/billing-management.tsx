"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { toast } from "sonner" // shadcn/ui toast

interface Bill {
  billId: string
  patientName: string
  patientId: string
  amount: number
  date: string
  dueDate: string
  status: "paid" | "pending" | "overdue"
  description: string
  paymentMethod?: string
  paidDate?: string
}

// ✅ Correct API URLs
const BILLING_API = "https://1238we3ws8.execute-api.ap-south-1.amazonaws.com/prod"
const S3_API = "https://9qsgb7d9pc.execute-api.ap-south-1.amazonaws.com/prod/files"

export default function BillingManagement() {
  const [bills, setBills] = useState<Bill[]>([])
  const [showForm, setShowForm] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState<string>("all")
  const [formData, setFormData] = useState({
    patientName: "",
    patientId: "",
    amount: "",
    date: "",
    dueDate: "",
    description: "",
  })

  // ✅ Fetch bills
  useEffect(() => {
    async function fetchBills() {
      try {
        const res = await fetch(`${BILLING_API}/billing`)
        if (!res.ok) throw new Error("Failed to fetch bills")
        const data = await res.json()
        setBills(data)
      } catch (err) {
        console.error("Error fetching bills:", err)
        toast.error("Failed to load bills.")
      }
    }
    fetchBills()
  }, [])

  // ✅ Add new bill
  const handleAddBill = async () => {
    if (!formData.patientName || !formData.amount || !formData.date) {
      toast.warning("Please fill all required fields.")
      return
    }

    const newBill: Bill = {
      billId: `B${Date.now()}`,
      patientName: formData.patientName,
      patientId: formData.patientId,
      amount: Number(formData.amount),
      date: formData.date,
      dueDate: formData.dueDate,
      description: formData.description,
      status: "pending",
    }

    try {
      const res = await fetch(`${BILLING_API}/billing`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newBill),
      })

      if (res.ok) {
        toast.success("✅ Bill created successfully!")
        toast.info("📢 Notification sent to admin (via SNS)")
        setBills([...bills, newBill])
        setFormData({
          patientName: "",
          patientId: "",
          amount: "",
          date: "",
          dueDate: "",
          description: "",
        })
        setShowForm(false)
      } else {
        const errText = await res.text()
        toast.error("❌ Failed to create bill: " + errText)
      }
    } catch (err) {
      console.error("Error adding bill:", err)
      toast.error("⚠️ Network error while adding bill.")
    }
  }

  // ✅ Delete bill
  const handleDeleteBill = async (billId: string) => {
    if (!confirm("Are you sure you want to delete this bill?")) return

    try {
      const res = await fetch(`${BILLING_API}/billing`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ billId }),
      })

      if (res.ok) {
        toast.success("🗑️ Bill deleted successfully!")
        setBills(bills.filter((b) => b.billId !== billId))
      } else {
        const errText = await res.text()
        toast.error("❌ Failed to delete bill: " + errText)
      }
    } catch (err) {
      console.error("Error deleting bill:", err)
      toast.error("⚠️ Network error while deleting bill.")
    }
  }

  // ✅ Upload file to S3
  const handleFileUpload = async (file: File) => {
    if (!file) {
      toast.warning("Please select a file before uploading.")
      return
    }

    const reader = new FileReader()
    reader.onloadend = async () => {
      const base64File = (reader.result as string).split(",")[1]
      try {
        const res = await fetch(S3_API, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            fileName: file.name,
            fileContent: base64File,
          }),
        })

        const data = await res.json()
        if (res.ok) {
          toast.success(`✅ ${data.message}`)
        } else {
          toast.error(`❌ Upload failed: ${data.error || "Unknown error"}`)
        }
      } catch (error) {
        console.error(error)
        toast.error("⚠️ Error uploading file.")
      }
    }
    reader.readAsDataURL(file)
  }

  // ✅ Filtering
  const filteredBills = bills.filter((bill) => {
    const matchesStatus = filterStatus === "all" || bill.status === filterStatus
    const matchesSearch =
      bill.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bill.billId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bill.patientId.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesStatus && matchesSearch
  })

  // ✅ Stats
  const totalRevenue = bills.filter((b) => b.status === "paid").reduce((sum, b) => sum + b.amount, 0)
  const pendingAmount = bills.filter((b) => b.status === "pending").reduce((sum, b) => sum + b.amount, 0)
  const overdueAmount = bills.filter((b) => b.status === "overdue").reduce((sum, b) => sum + b.amount, 0)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "paid":
        return "bg-green-100 text-green-700"
      case "pending":
        return "bg-yellow-100 text-yellow-700"
      case "overdue":
        return "bg-red-100 text-red-700"
      default:
        return "bg-gray-100 text-gray-600"
    }
  }

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Billing & Payment</h2>
        <Button onClick={() => setShowForm(!showForm)} className="bg-blue-600 hover:bg-blue-700 text-white">
          {showForm ? "Cancel" : "Create Bill"}
        </Button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <Card className="p-4 bg-white">
          <p className="text-gray-500 text-sm">Total Revenue</p>
          <p className="text-2xl font-bold text-green-600 mt-2">${totalRevenue.toFixed(2)}</p>
        </Card>
        <Card className="p-4 bg-white">
          <p className="text-gray-500 text-sm">Pending Amount</p>
          <p className="text-2xl font-bold text-yellow-600 mt-2">${pendingAmount.toFixed(2)}</p>
        </Card>
        <Card className="p-4 bg-white">
          <p className="text-gray-500 text-sm">Overdue Amount</p>
          <p className="text-2xl font-bold text-red-600 mt-2">${overdueAmount.toFixed(2)}</p>
        </Card>
      </div>

      {/* Create Bill Form */}
      {showForm && (
        <Card className="p-6 mb-6 bg-white">
          <div className="grid grid-cols-2 gap-4">
            <Input placeholder="Patient Name" value={formData.patientName} onChange={(e) => setFormData({ ...formData, patientName: e.target.value })} />
            <Input placeholder="Patient ID" value={formData.patientId} onChange={(e) => setFormData({ ...formData, patientId: e.target.value })} />
            <Input placeholder="Amount" type="number" value={formData.amount} onChange={(e) => setFormData({ ...formData, amount: e.target.value })} />
            <Input type="date" value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} />
            <Input type="date" value={formData.dueDate} onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })} />
            <Input placeholder="Description" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} className="col-span-2" />

            {/* ✅ File Upload */}
            <Input
              type="file"
              onChange={(e) => {
                const file = e.target.files?.[0]
                if (file) handleFileUpload(file)
              }}
              className="col-span-2"
            />
          </div>
          <Button onClick={handleAddBill} className="mt-4 w-full bg-green-600 hover:bg-green-700 text-white">
            Save Bill
          </Button>
        </Card>
      )}

      {/* Search + Filter */}
      <div className="flex gap-4 mb-6">
        <Input
          type="text"
          placeholder="Search by patient name, ID, or bill ID..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1"
        />
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg"
        >
          <option value="all">All Status</option>
          <option value="paid">Paid</option>
          <option value="pending">Pending</option>
          <option value="overdue">Overdue</option>
        </select>
      </div>

      {/* Bill List */}
      <div className="grid gap-4">
        {filteredBills.length > 0 ? (
          filteredBills.map((bill) => (
            <Card key={bill.billId} className="p-4 bg-white hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <p className="font-semibold">{bill.patientName}</p>
                    <span className={`text-xs px-2 py-1 rounded-full capitalize ${getStatusColor(bill.status)}`}>
                      {bill.status}
                    </span>
                  </div>
                  <p className="text-sm">Bill ID: {bill.billId}</p>
                  <p className="text-sm">Patient ID: {bill.patientId}</p>
                  <p className="text-sm">Description: {bill.description}</p>
                  <p className="text-sm">Date: {bill.date}</p>
                  {bill.dueDate && <p className="text-sm">Due Date: {bill.dueDate}</p>}
                  <p className="text-lg font-bold mt-2">${bill.amount.toFixed(2)}</p>
                </div>
                <div className="flex flex-col gap-2">
                  <Button onClick={() => toast.info(`Viewing ${bill.billId}`)} className="bg-blue-600 hover:bg-blue-700 text-white text-sm">
                    View
                  </Button>
                  <Button onClick={() => handleDeleteBill(bill.billId)} className="bg-red-500 hover:bg-red-600 text-white text-sm">
                    Delete
                  </Button>
                </div>
              </div>
            </Card>
          ))
        ) : (
          <Card className="p-8 text-center">
            <p>No bills found</p>
          </Card>
        )}
      </div>
    </div>
  )
}

