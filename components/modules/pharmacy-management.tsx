"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

interface Medicine {
  id: string
  name: string
  stock: number
  price: number
  minStock: number
  expiryDate?: string
  category?: string
  supplier?: string
}

export default function PharmacyManagement() {
  const [medicines, setMedicines] = useState<Medicine[]>([
    {
      id: "M001",
      name: "Aspirin",
      stock: 500,
      price: 5.99,
      minStock: 100,
      category: "Pain Relief",
      expiryDate: "2026-12-31",
      supplier: "Pharma Corp",
    },
    {
      id: "M002",
      name: "Amoxicillin",
      stock: 45,
      price: 12.5,
      minStock: 100,
      category: "Antibiotics",
      expiryDate: "2025-06-30",
      supplier: "MediSupply",
    },
    {
      id: "M003",
      name: "Ibuprofen",
      stock: 300,
      price: 8.99,
      minStock: 100,
      category: "Pain Relief",
      expiryDate: "2026-08-15",
      supplier: "Pharma Corp",
    },
  ])
  const [showForm, setShowForm] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedMedicine, setSelectedMedicine] = useState<Medicine | null>(null)
  const [updateStock, setUpdateStock] = useState("")
  const [formData, setFormData] = useState({
    name: "",
    stock: "",
    price: "",
    minStock: "",
    category: "",
    expiryDate: "",
    supplier: "",
  })

  const handleAddMedicine = () => {
    if (formData.name && formData.stock && formData.price) {
      setMedicines([
        ...medicines,
        {
          id: `M${String(medicines.length + 1).padStart(3, "0")}`,
          name: formData.name,
          stock: Number.parseInt(formData.stock),
          price: Number.parseFloat(formData.price),
          minStock: Number.parseInt(formData.minStock) || 100,
          category: formData.category,
          expiryDate: formData.expiryDate,
          supplier: formData.supplier,
        },
      ])
      setFormData({
        name: "",
        stock: "",
        price: "",
        minStock: "",
        category: "",
        expiryDate: "",
        supplier: "",
      })
      setShowForm(false)
    }
  }

  const handleUpdateStock = (medicineId: string, newStock: number) => {
    setMedicines(medicines.map((med) => (med.id === medicineId ? { ...med, stock: newStock } : med)))
    setSelectedMedicine(null)
    setUpdateStock("")
  }

  const filteredMedicines = medicines.filter(
    (medicine) =>
      medicine.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      medicine.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      medicine.category?.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const lowStockMedicines = medicines.filter((med) => med.stock < med.minStock)
  const totalInventoryValue = medicines.reduce((sum, med) => sum + med.stock * med.price, 0)

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-neutral-900">Pharmacy & Inventory</h2>
        <Button onClick={() => setShowForm(!showForm)} className="bg-primary hover:bg-primary-dark text-white">
          {showForm ? "Cancel" : "Add Medicine"}
        </Button>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <Card className="p-4 bg-white">
          <p className="text-neutral-600 text-sm">Total Medicines</p>
          <p className="text-2xl font-bold text-primary mt-2">{medicines.length}</p>
        </Card>
        <Card className="p-4 bg-white">
          <p className="text-neutral-600 text-sm">Low Stock Alert</p>
          <p className={`text-2xl font-bold mt-2 ${lowStockMedicines.length > 0 ? "text-danger" : "text-success"}`}>
            {lowStockMedicines.length}
          </p>
        </Card>
        <Card className="p-4 bg-white">
          <p className="text-neutral-600 text-sm">Inventory Value</p>
          <p className="text-2xl font-bold text-primary mt-2">${totalInventoryValue.toFixed(2)}</p>
        </Card>
      </div>

      {lowStockMedicines.length > 0 && (
        <Card className="p-4 mb-6 bg-danger/10 border border-danger/20">
          <p className="text-danger font-semibold mb-2">Low Stock Alert</p>
          <div className="space-y-1">
            {lowStockMedicines.map((med) => (
              <p key={med.id} className="text-sm text-danger">
                {med.name}: {med.stock} units (Min: {med.minStock})
              </p>
            ))}
          </div>
        </Card>
      )}

      {showForm && (
        <Card className="p-6 mb-6 bg-white">
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Medicine Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <input
              type="text"
              placeholder="Category"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <input
              type="number"
              placeholder="Stock Quantity"
              value={formData.stock}
              onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
              className="px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <input
              type="number"
              placeholder="Price"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              className="px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <input
              type="number"
              placeholder="Min Stock Level"
              value={formData.minStock}
              onChange={(e) => setFormData({ ...formData, minStock: e.target.value })}
              className="px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <input
              type="date"
              placeholder="Expiry Date"
              value={formData.expiryDate}
              onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
              className="px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <input
              type="text"
              placeholder="Supplier"
              value={formData.supplier}
              onChange={(e) => setFormData({ ...formData, supplier: e.target.value })}
              className="px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary col-span-2"
            />
          </div>
          <Button onClick={handleAddMedicine} className="mt-4 w-full bg-success hover:bg-green-600 text-white">
            Save Medicine
          </Button>
        </Card>
      )}

      <div className="mb-6">
        <Input
          type="text"
          placeholder="Search by name, ID, or category..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-2 border border-neutral-300 rounded-lg"
        />
      </div>

      <div className="grid gap-4">
        {filteredMedicines.length > 0 ? (
          filteredMedicines.map((medicine) => (
            <Card key={medicine.id} className="p-4 bg-white hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <p className="font-semibold text-neutral-900">{medicine.name}</p>
                    {medicine.stock < medicine.minStock && (
                      <span className="text-xs px-2 py-1 rounded-full bg-danger/20 text-danger">Low Stock</span>
                    )}
                  </div>
                  <p className="text-sm text-neutral-600">ID: {medicine.id}</p>
                  {medicine.category && <p className="text-sm text-neutral-600">Category: {medicine.category}</p>}
                  <p
                    className={`text-sm font-medium ${medicine.stock < medicine.minStock ? "text-danger" : "text-success"}`}
                  >
                    Stock: {medicine.stock} units (Min: {medicine.minStock})
                  </p>
                  <p className="text-sm text-neutral-600">Price: ${medicine.price.toFixed(2)}</p>
                  {medicine.expiryDate && <p className="text-sm text-neutral-600">Expiry: {medicine.expiryDate}</p>}
                  {medicine.supplier && <p className="text-sm text-neutral-600">Supplier: {medicine.supplier}</p>}
                </div>
                <Button
                  onClick={() => setSelectedMedicine(medicine)}
                  className="bg-primary hover:bg-primary-dark text-white text-sm"
                >
                  Update Stock
                </Button>
              </div>
            </Card>
          ))
        ) : (
          <Card className="p-8 bg-white text-center">
            <p className="text-neutral-600">No medicines found</p>
          </Card>
        )}
      </div>

      {selectedMedicine && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-md p-6 bg-white">
            <h3 className="text-xl font-bold text-neutral-900 mb-4">Update Stock</h3>
            <div className="space-y-3 mb-6">
              <div>
                <p className="text-sm text-neutral-600">Medicine</p>
                <p className="font-medium text-neutral-900">{selectedMedicine.name}</p>
              </div>
              <div>
                <p className="text-sm text-neutral-600">Current Stock</p>
                <p className="font-medium text-neutral-900">{selectedMedicine.stock} units</p>
              </div>
              <div>
                <label className="text-sm text-neutral-600">New Stock Quantity</label>
                <input
                  type="number"
                  value={updateStock}
                  onChange={(e) => setUpdateStock(e.target.value)}
                  placeholder="Enter new stock quantity"
                  className="w-full mt-1 px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                onClick={() => {
                  if (updateStock) {
                    handleUpdateStock(selectedMedicine.id, Number.parseInt(updateStock))
                  }
                }}
                className="flex-1 bg-success hover:bg-green-600 text-white"
              >
                Update
              </Button>
              <Button
                onClick={() => {
                  setSelectedMedicine(null)
                  setUpdateStock("")
                }}
                className="flex-1 bg-neutral-200 hover:bg-neutral-300 text-neutral-900"
              >
                Cancel
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}
