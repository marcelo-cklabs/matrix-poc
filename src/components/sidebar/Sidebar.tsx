'use client'

import { useState } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { cn } from '../../lib/utils'
import { useAuth, PerfilUsuario } from '../auth/auth-system'
import { ThemeToggle } from '../theme-toggle'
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
  X,
  Building2,
  Plus,
  List,
  AlertTriangle,
  Clock,
  MapPin,
  Tag
} from 'lucide-react'

interface MenuItem {
  icon: React.ComponentType<{ className?: string }>
  label: string
  href?: string
  children?: MenuItem[]
  expanded?: boolean
  requiresAuth?: boolean
  requiresRole?: 'gerente_suporte' | 'tecnico_suporte'
  badge?: string
}

const menuItems: MenuItem[] = [
  {
    icon: LayoutDashboard,
    label: 'Dashboard',
    href: '/'
  },
  {
    icon: Users,
    label: 'Grupos Empresariais',
    href: '/grupos-empresariais',
    requiresRole: 'gerente_suporte'
  },
  {
    icon: Building2,
    label: 'Clientes',
    children: [
      { icon: List, label: 'Lista de Clientes', href: '/clientes' },
      { icon: Plus, label: 'Cadastrar Cliente', href: '/clientes/novo', requiresRole: 'gerente_suporte' },
      { icon: MapPin, label: 'Gerenciar Locais', href: '/clientes/locais' },
      { icon: Plus, label: 'Tipos de Local', href: '/clientes/tipos-local' },
      { icon: Tag, label: 'Categorias de Suíte', href: '/clientes/categorias-suite' }
    ]
  },
  {
    icon: Monitor,
    label: 'Equipamentos',
    children: [
      { icon: List, label: 'Lista de Equipamentos', href: '/equipamentos' },
      { icon: Plus, label: 'Cadastrar Equipamento', href: '/equipamentos/novo' },
      { icon: AlertTriangle, label: 'Não Associados', href: '/equipamentos/nao-associados' }
    ]
  },
  {
    icon: LinkIcon,
    label: 'Associações',
    children: [
      { icon: LinkIcon, label: 'Associar Equipamentos', href: '/associacoes' },
      { icon: BarChart3, label: 'Relatório de Associações', href: '/associacoes/relatorio' },
      { icon: AlertTriangle, label: 'Equipamentos Órfãos', href: '/associacoes/orfaos' }
    ]
  },
  {
    icon: Phone,
    label: 'Chamados',
    children: [
      { icon: List, label: 'Todos os Chamados', href: '/chamados' },
      { icon: Plus, label: 'Novo Chamado', href: '/chamados/novo' },
      { icon: AlertTriangle, label: 'Chamados Abertos', href: '/chamados?status=aberto', badge: '8' },
      { icon: Clock, label: 'Em Andamento', href: '/chamados?status=em_andamento', badge: '5' }
    ]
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
  const { usuario, isGerente, isTecnico } = useAuth()
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({
    // Expandir chamados por padrão se estiver na página de chamados
    'Chamados': pathname.startsWith('/chamados')
  })

  const toggleExpanded = (label: string) => {
    setExpandedItems(prev => ({
      ...prev,
      [label]: !prev[label]
    }))
  }

  const isActive = (href?: string) => {
    if (!href) return false
    // Remover query params para comparação
    const cleanHref = href.split('?')[0]
    const cleanPathname = pathname.split('?')[0]
    return cleanPathname === cleanHref || (cleanHref !== '/' && cleanPathname.startsWith(cleanHref))
  }

  // Verificar se o usuário tem permissão para ver o item
  const hasPermission = (item: MenuItem): boolean => {
    if (!item.requiresAuth && !item.requiresRole) return true
    if (!usuario) return false
    
    if (item.requiresRole === 'gerente_suporte') return isGerente
    if (item.requiresRole === 'tecnico_suporte') return isTecnico
    
    return true
  }

  const renderMenuItem = (item: MenuItem, level = 0) => {
    if (!hasPermission(item)) return null
    
    const hasChildren = item.children && item.children.length > 0
    const isExpanded = expandedItems[item.label]
    const isItemActive = isActive(item.href)

    if (hasChildren) {
      // Filtrar filhos com permissão
      const visibleChildren = item.children?.filter(hasPermission) || []
      if (visibleChildren.length === 0) return null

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
            <item.icon className="h-4 w-4 flex-shrink-0" />
            {!collapsed && (
              <>
                <span className="flex-1 text-left">{item.label}</span>
                {item.badge && (
                  <span className="bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">
                    {item.badge}
                  </span>
                )}
                {isExpanded ? (
                  <ChevronDown className="h-4 w-4 flex-shrink-0" />
                ) : (
                  <ChevronRight className="h-4 w-4 flex-shrink-0" />
                )}
              </>
            )}
          </button>
          
          {!collapsed && isExpanded && (
            <div className="mt-1 space-y-1">
              {visibleChildren.map(child => renderMenuItem(child, level + 1))}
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
        <item.icon className="h-4 w-4 flex-shrink-0" />
        {!collapsed && (
          <div className="flex items-center justify-between w-full">
            <span>{item.label}</span>
            {item.badge && (
              <span className="bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">
                {item.badge}
              </span>
            )}
          </div>
        )}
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
        
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            onClick={onToggle}
            className="p-1 rounded-md hover:bg-sidebar-accent text-sidebar-foreground/70 hover:text-sidebar-foreground"
          >
            {collapsed ? <Menu className="h-4 w-4" /> : <X className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Perfil do usuário (compacto) */}
      {!collapsed && usuario && (
        <div className="px-4 pb-2">
          <PerfilUsuario compacto />
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 px-4 pb-4 overflow-y-auto">
        <div className="space-y-1">
          {menuItems.map(item => renderMenuItem(item))}
        </div>
      </nav>

      {/* Footer */}
      {!collapsed && (
        <div className="p-4 border-t border-sidebar-border">
          <div className="text-xs text-sidebar-foreground/50 text-center">
            Matrix v2.0.0 - Sprint 4
          </div>
        </div>
      )}
    </div>
  )
}
