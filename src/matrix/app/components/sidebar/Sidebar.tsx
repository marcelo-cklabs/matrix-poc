'use client'

import { useState } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { cn } from '../../lib/utils'
import { 
  LayoutDashboard, 
  Users, 
  Monitor, 
  Link as LinkIcon,
  Phone,
  BarChart3,
  ChevronDown,
  ChevronRight,
  Menu,
  X
} from 'lucide-react'

interface MenuItem {
  icon: React.ComponentType<{ className?: string }>
  label: string
  href?: string
  children?: MenuItem[]
  expanded?: boolean
}

const menuItems: MenuItem[] = [
  {
    icon: LayoutDashboard,
    label: 'Dashboard',
    href: '/'
  },
  {
    icon: Users,
    label: 'Clientes',
    children: [
      { icon: Users, label: 'Lista de Clientes', href: '/clientes' },
      { icon: Users, label: 'Cadastrar Cliente', href: '/clientes/novo' },
      { icon: Users, label: 'Gerenciar Unidades/Suítes', href: '/clientes/unidades' }
    ]
  },
  {
    icon: Monitor,
    label: 'Equipamentos',
    children: [
      { icon: Monitor, label: 'Lista de Equipamentos', href: '/equipamentos' },
      { icon: Monitor, label: 'Cadastrar Equipamento', href: '/equipamentos/novo' },
      { icon: Monitor, label: 'Equipamentos Não Associados', href: '/equipamentos/nao-associados' }
    ]
  },
  {
    icon: LinkIcon,
    label: 'Associações',
    children: [
      { icon: LinkIcon, label: 'Associar Equipamentos', href: '/associacoes' },
      { icon: LinkIcon, label: 'Relatório de Associações', href: '/associacoes/relatorio' },
      { icon: LinkIcon, label: 'Equipamentos Órfãos', href: '/associacoes/orfaos' }
    ]
  },
  {
    icon: Phone,
    label: 'Chamados',
    href: '/chamados'
  },
  {
    icon: BarChart3,
    label: 'Relatórios',
    href: '/relatorios'
  }
]

interface SidebarProps {
  collapsed?: boolean
  onToggle?: () => void
}

export function Sidebar({ collapsed = false, onToggle }: SidebarProps) {
  const pathname = usePathname()
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({})

  const toggleExpanded = (label: string) => {
    setExpandedItems(prev => ({
      ...prev,
      [label]: !prev[label]
    }))
  }

  const isActive = (href?: string) => {
    if (!href) return false
    return pathname === href || (href !== '/' && pathname.startsWith(href))
  }

  const renderMenuItem = (item: MenuItem, level = 0) => {
    const hasChildren = item.children && item.children.length > 0
    const isExpanded = expandedItems[item.label]
    const isItemActive = isActive(item.href)

    if (hasChildren) {
      return (
        <div key={item.label}>
          <button
            onClick={() => toggleExpanded(item.label)}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors",
              "text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent",
              level > 0 && "ml-6"
            )}
          >
            <item.icon className="h-4 w-4" />
            {!collapsed && (
              <>
                <span className="flex-1 text-left">{item.label}</span>
                {isExpanded ? (
                  <ChevronDown className="h-4 w-4" />
                ) : (
                  <ChevronRight className="h-4 w-4" />
                )}
              </>
            )}
          </button>
          
          {!collapsed && isExpanded && item.children && (
            <div className="mt-1 space-y-1">
              {item.children.map(child => renderMenuItem(child, level + 1))}
            </div>
          )}
        </div>
      )
    }

    return (
      <Link
        key={item.label}
        href={item.href || '#'}
        className={cn(
          "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors",
          level > 0 && "ml-6",
          isItemActive
            ? "bg-sidebar-accent text-sidebar-accent-foreground"
            : "text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent"
        )}
      >
        <item.icon className="h-4 w-4" />
        {!collapsed && <span>{item.label}</span>}
      </Link>
    )
  }

  return (
    <div className={cn(
      "flex flex-col h-full bg-sidebar border-r border-sidebar-border transition-all duration-300",
      collapsed ? "w-16" : "w-64"
    )}>
      {/* Header */}
      <div className="flex items-center justify-between p-4">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Monitor className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-semibold text-sidebar-foreground">Matrix</span>
          </div>
        )}
        
        <button
          onClick={onToggle}
          className="p-1 rounded-md hover:bg-sidebar-accent text-sidebar-foreground/70 hover:text-sidebar-foreground"
        >
          {collapsed ? <Menu className="h-4 w-4" /> : <X className="h-4 w-4" />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 pb-4">
        <div className="space-y-1">
          {menuItems.map(item => renderMenuItem(item))}
        </div>
      </nav>

      {/* Footer */}
      {!collapsed && (
        <div className="p-4 border-t border-sidebar-border">
          <div className="text-xs text-sidebar-foreground/50 text-center">
            Matrix v1.0.0
          </div>
        </div>
      )}
    </div>
  )
}
