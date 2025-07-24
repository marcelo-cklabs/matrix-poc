'use client'

import { useState } from 'react'
import { Sidebar } from './sidebar/Sidebar'
import { useAuth, LoginForm, PerfilUsuario } from './auth/auth-system'

interface AppLayoutProps {
  children: React.ReactNode
}

export function AppLayout({ children }: AppLayoutProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const { isLoggedIn } = useAuth()

  // Se não estiver logado, mostrar tela de login
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <LoginForm />
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar 
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      />
      
      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  )
}
