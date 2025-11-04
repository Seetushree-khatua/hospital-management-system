"use client"

import { Button } from "@/components/ui/button"
import { useAuth } from "@/lib/auth-context"

interface SidebarProps {
  modules: Array<{ id: string; label: string; icon: string }>
  activeModule: string
  onModuleChange: (moduleId: string) => void
  userRole: string
  onLogout: () => void
}

export default function Sidebar({ modules, activeModule, onModuleChange, userRole, onLogout }: SidebarProps) {
  const { hasPermission } = useAuth()

  const filteredModules = modules.filter((module) => {
    const permissionMap: Record<string, string> = {
      dashboard: "view_dashboard",
      patients: "manage_patients",
      doctors: "manage_doctors",
      appointments: "manage_appointments",
      pharmacy: "manage_pharmacy",
      billing: "manage_billing",
      reports: "view_reports",
    }
    return hasPermission(permissionMap[module.id] || "view_dashboard")
  })

  return (
    <aside className="w-64 bg-white border-r border-neutral-200 flex flex-col h-screen sticky top-0">
      <div className="p-6 border-b border-neutral-200">
        <h2 className="text-2xl font-bold text-primary">HMS</h2>
        <p className="text-sm text-neutral-600 mt-1">{userRole}</p>
      </div>

      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {filteredModules.map((module) => (
          <button
            key={module.id}
            onClick={() => onModuleChange(module.id)}
            className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
              activeModule === module.id
                ? "bg-primary-light text-primary font-medium"
                : "text-neutral-700 hover:bg-neutral-100"
            }`}
          >
            <span className="mr-2">{module.icon}</span>
            {module.label}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-neutral-200">
        <Button onClick={onLogout} className="w-full bg-danger hover:bg-red-600 text-white">
          Logout
        </Button>
      </div>
    </aside>
  )
}
