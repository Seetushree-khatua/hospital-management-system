"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function BillingReceipts() {
  const [bills, setBills] = useState([
    {
      id: "B001",
      patientName: "John Doe",
      amount: 250.0,
      date: "2025-10-15",
      status: "Paid",
      description: "Consultation + Tests",
    },
  ])

  return (
    <div>
      <h2 className="text-2xl font-bold text-neutral-900 mb-6">Billing & Receipts</h2>

      <div className="grid gap-4">
        {bills.map((bill) => (
          <Card key={bill.id} className="p-4 bg-white">
            <div className="flex justify-between items-start">
              <div>
                <p className="font-semibold text-neutral-900">{bill.patientName}</p>
                <p className="text-sm text-neutral-600">Bill ID: {bill.id}</p>
                <p className="text-sm text-neutral-600">Description: {bill.description}</p>
                <p className="text-sm text-neutral-600">Date: {bill.date}</p>
                <p className="text-lg font-bold text-primary mt-2">${bill.amount.toFixed(2)}</p>
                <p className={`text-sm font-medium mt-1 ${bill.status === "Paid" ? "text-success" : "text-warning"}`}>
                  Status: {bill.status}
                </p>
              </div>
              <div className="space-y-2">
                <Button className="bg-primary hover:bg-primary-dark text-white text-sm">Download Receipt</Button>
                <Button className="bg-neutral-600 hover:bg-neutral-700 text-white text-sm">Print</Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
