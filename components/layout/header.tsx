"use client"

import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"

interface HeaderProps {
  title: string
  onLogout: () => void
}

export default function Header({ title, onLogout }: HeaderProps) {
  const { user } = useAuth()

  return (
    <header className="bg-white border-b border-neutral-200 px-8 py-4 flex items-center justify-between sticky top-0 z-10">
      <h1 className="text-2xl font-bold text-neutral-900">{title}</h1>
      <div className="flex items-center gap-4">
        <div className="text-right">
          <p className="text-sm font-medium text-neutral-900">{user?.name}</p>
          <p className="text-xs text-neutral-600 capitalize">{user?.role}</p>
        </div>
        <Button
          onClick={onLogout}
          variant="outline"
          className="text-danger border-danger hover:bg-red-50 bg-transparent"
        >
          Logout
        </Button>
      </div>
    </header>
  )
}
