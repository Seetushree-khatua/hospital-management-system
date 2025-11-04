"use client"

import { Card } from "@/components/ui/card"

export default function MyBills() {
  const bills = [
    {
      id: "B001",
      description: "Consultation + Lab Tests",
      amount: 250.0,
      date: "2025-10-15",
      status: "Paid",
      dueDate: "2025-10-20",
    },
    {
      id: "B002",
      description: "Follow-up Consultation",
      amount: 150.0,
      date: "2025-10-18",
      status: "Pending",
      dueDate: "2025-10-25",
    },
  ]

  return (
    <div>
      <h2 className="text-2xl font-bold text-neutral-900 mb-6">My Bills</h2>

      <div className="grid gap-4">
        {bills.map((bill) => (
          <Card key={bill.id} className="p-4 bg-white">
            <div className="flex justify-between items-start">
              <div>
                <p className="font-semibold text-neutral-900">{bill.description}</p>
                <p className="text-sm text-neutral-600">Bill ID: {bill.id}</p>
                <p className="text-sm text-neutral-600">Date: {bill.date}</p>
                <p className="text-sm text-neutral-600">Due Date: {bill.dueDate}</p>
                <p className="text-lg font-bold text-primary mt-2">${bill.amount.toFixed(2)}</p>
                <p className={`text-sm font-medium mt-1 ${bill.status === "Paid" ? "text-success" : "text-warning"}`}>
                  Status: {bill.status}
                </p>
              </div>
              <div className="space-y-2">
                <button className="px-4 py-2 bg-primary hover:bg-primary-dark text-white rounded-lg text-sm w-full">
                  Download
                </button>
                {bill.status === "Pending" && (
                  <button className="px-4 py-2 bg-success hover:bg-green-600 text-white rounded-lg text-sm w-full">
                    Pay Now
                  </button>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
