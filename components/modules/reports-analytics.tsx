"use client"

import { Card } from "@/components/ui/card"

export default function ReportsAnalytics() {
  const stats = [
    { label: "Total Patients", value: "1,234", change: "+12%" },
    { label: "Total Doctors", value: "45", change: "+3%" },
    { label: "Monthly Revenue", value: "$45,200", change: "+8%" },
    { label: "Appointments", value: "892", change: "+15%" },
  ]

  return (
    <div>
      <h2 className="text-2xl font-bold text-neutral-900 mb-6">Reports & Analytics</h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, index) => (
          <Card key={index} className="p-6 bg-white">
            <p className="text-neutral-600 text-sm">{stat.label}</p>
            <p className="text-3xl font-bold text-primary mt-2">{stat.value}</p>
            <p className="text-sm text-success mt-2">{stat.change} from last month</p>
          </Card>
        ))}
      </div>

      <Card className="p-6 bg-white">
        <h3 className="text-lg font-semibold text-neutral-900 mb-4">Monthly Performance</h3>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm text-neutral-600">Patient Visits</span>
              <span className="text-sm font-semibold">78%</span>
            </div>
            <div className="w-full bg-neutral-200 rounded-full h-2">
              <div className="bg-primary h-2 rounded-full" style={{ width: "78%" }}></div>
            </div>
          </div>
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm text-neutral-600">Doctor Utilization</span>
              <span className="text-sm font-semibold">65%</span>
            </div>
            <div className="w-full bg-neutral-200 rounded-full h-2">
              <div className="bg-success h-2 rounded-full" style={{ width: "65%" }}></div>
            </div>
          </div>
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm text-neutral-600">Revenue Target</span>
              <span className="text-sm font-semibold">92%</span>
            </div>
            <div className="w-full bg-neutral-200 rounded-full h-2">
              <div className="bg-warning h-2 rounded-full" style={{ width: "92%" }}></div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
