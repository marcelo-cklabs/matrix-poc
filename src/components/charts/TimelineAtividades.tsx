'use client'

import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Badge } from '../ui/badge'
import { Button } from '../ui/button'
import { 
  Clock, 
  Ticket, 
  CheckCircle, 
  AlertTriangle, 
  User, 
  Building2,
  Monitor,
  ArrowRight,
  Filter,
  RefreshCw
} from 'lucide-react'
import { AtividadeRecente } from '@/types'
import { useState } from 'react'

interface TimelineAtividadesProps {
  atividades: AtividadeRecente[]
  loading?: boolean
  onRefresh?: () => void
}

export function TimelineAtividades({ atividades, loading = false, onRefresh }: TimelineAtividadesProps) {
  const [filtroTipo, setFiltroTipo] = useState<string>('')

  // Filtrar atividades por tipo
  const atividadesFiltradas = filtroTipo 
    ? atividades.filter(atividade => atividade.tipo === filtroTipo)
    : atividades

  // Tipos de atividade únicos
  const tiposUnicos = Array.from(new Set(atividades.map(a => a.tipo)))

  // Função para formatar timestamp
  const formatTime = (timestamp: string) => {
    const now = new Date()
    const activityTime = new Date(timestamp)
    const diffMinutes = Math.floor((now.getTime() - activityTime.getTime()) / (1000 * 60))
    
    if (diffMinutes < 1) return 'Agora'
    if (diffMinutes < 60) return `${diffMinutes}min atrás`
    const diffHours = Math.floor(diffMinutes / 60)
    if (diffHours < 24) return `${diffHours}h atrás`
    const diffDays = Math.floor(diffHours / 24)
    return `${diffDays}d atrás`
  }

  // Função para obter configuração por tipo
  const getActivityConfig = (tipo: string) => {
    const configs = {
      'chamado_aberto': {
        icon: Ticket,
        color: 'bg-red-500',
        borderColor: 'border-red-200',
        bgColor: 'bg-red-50',
        badge: 'destructive',
        label: 'Chamado Aberto'
      },
      'chamado_fechado': {
        icon: CheckCircle,
        color: 'bg-green-500',
        borderColor: 'border-green-200',
        bgColor: 'bg-green-50',
        badge: 'default',
        label: 'Chamado Fechado'
      },
      'chamado_atribuido': {
        icon: User,
        color: 'bg-blue-500',
        borderColor: 'border-blue-200',
        bgColor: 'bg-blue-50',
        badge: 'secondary',
        label: 'Chamado Atribuído'
      },
      'equipamento_associado': {
        icon: Monitor,
        color: 'bg-purple-500',
        borderColor: 'border-purple-200',
        bgColor: 'bg-purple-50',
        badge: 'outline',
        label: 'Equipamento Associado'
      },
      'cliente_cadastrado': {
        icon: Building2,
        color: 'bg-orange-500',
        borderColor: 'border-orange-200',
        bgColor: 'bg-orange-50',
        badge: 'secondary',
        label: 'Cliente Cadastrado'
      }
    }

    return configs[tipo as keyof typeof configs] || {
      icon: AlertTriangle,
      color: 'bg-gray-500',
      borderColor: 'border-gray-200',
      bgColor: 'bg-gray-50',
      badge: 'outline',
      label: 'Atividade'
    }
  }

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Atividades Recentes
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex items-center space-x-4 p-3 rounded-lg">
                <div className="w-8 h-8 bg-muted rounded-full animate-pulse" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-muted rounded w-3/4 animate-pulse" />
                  <div className="h-3 bg-muted rounded w-1/2 animate-pulse" />
                </div>
                <div className="h-3 bg-muted rounded w-16 animate-pulse" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Atividades Recentes
          </CardTitle>
          
          <div className="flex items-center gap-2">
            {/* Filtros */}
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <select
                value={filtroTipo}
                onChange={(e) => setFiltroTipo(e.target.value)}
                className="text-sm border border-border rounded px-2 py-1 bg-background"
              >
                <option value="">Todos</option>
                {tiposUnicos.map(tipo => {
                  const config = getActivityConfig(tipo)
                  return (
                    <option key={tipo} value={tipo}>
                      {config.label}
                    </option>
                  )
                })}
              </select>
            </div>

            {/* Botão de refresh */}
            {onRefresh && (
              <Button variant="ghost" size="sm" onClick={onRefresh}>
                <RefreshCw className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
        
        <div className="text-sm text-muted-foreground">
          {atividadesFiltradas.length} de {atividades.length} atividades
          {filtroTipo && ` • Filtrado por ${getActivityConfig(filtroTipo).label}`}
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="space-y-1">
          {atividadesFiltradas.map((activity, index) => {
            const config = getActivityConfig(activity.tipo)
            const Icon = config.icon
            
            return (
              <div 
                key={activity.id || index} 
                className={`flex items-start space-x-4 p-3 rounded-lg hover:${config.bgColor} transition-colors border-l-2 ${config.borderColor}`}
              >
                {/* Ícone */}
                <div className={`w-8 h-8 ${config.color} rounded-full flex items-center justify-center flex-shrink-0`}>
                  <Icon className="h-4 w-4 text-white" />
                </div>
                
                {/* Conteúdo */}
                <div className="flex-1 min-w-0">
                  {/* Título da atividade */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <p className="text-sm font-medium leading-tight">
                        {activity.descricao}
                      </p>
                      
                      {/* Informações contextuais */}
                      <div className="flex items-center gap-2 mt-2 flex-wrap">
                        {activity.clienteNome && (
                          <Badge variant="outline" className="text-xs">
                            <Building2 className="h-3 w-3 mr-1" />
                            {activity.clienteNome}
                          </Badge>
                        )}
                        
                        {activity.unidadeClienteNome && activity.clienteNome !== activity.unidadeClienteNome && (
                          <Badge variant="outline" className="text-xs">
                            <ArrowRight className="h-3 w-3 mr-1" />
                            {activity.unidadeClienteNome}
                          </Badge>
                        )}
                        
                        {activity.usuarioNome && (
                          <Badge variant="secondary" className="text-xs">
                            <User className="h-3 w-3 mr-1" />
                            {activity.usuarioNome}
                          </Badge>
                        )}

                        <Badge variant={config.badge as any} className="text-xs">
                          {config.label}
                        </Badge>
                      </div>
                    </div>
                    
                    {/* Timestamp */}
                    <div className="text-xs text-muted-foreground flex-shrink-0">
                      {formatTime(activity.timestamp)}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
          
          {atividadesFiltradas.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              <Clock className="h-8 w-8 mx-auto mb-2 opacity-50" />
              <p className="text-sm">
                {filtroTipo 
                  ? `Nenhuma atividade do tipo "${getActivityConfig(filtroTipo).label}"`
                  : "Nenhuma atividade recente"
                }
              </p>
              {filtroTipo && (
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => setFiltroTipo('')}
                  className="mt-2"
                >
                  Limpar Filtro
                </Button>
              )}
            </div>
          )}
        </div>
        
        {/* Estatísticas rápidas */}
        {atividades.length > 0 && (
          <div className="mt-6 pt-4 border-t grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {tiposUnicos.map(tipo => {
              const config = getActivityConfig(tipo)
              const count = atividades.filter(a => a.tipo === tipo).length
              return (
                <div key={tipo} className="space-y-1">
                  <div className="text-lg font-bold">{count}</div>
                  <div className="text-xs text-muted-foreground">{config.label}</div>
                </div>
              )
            })}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

// Hook para gerenciar atividades com refresh automático
export function useTimelineAtividades(intervalMs: number = 30000) {
  const [loading, setLoading] = useState(false)
  
  const refresh = async () => {
    setLoading(true)
    // Simular carregamento
    await new Promise(resolve => setTimeout(resolve, 500))
    setLoading(false)
    
    // Aqui seria feita a chamada real para API
    // const novasAtividades = await fetchAtividades()
    // setAtividades(novasAtividades)
  }

  // Auto-refresh opcional
  // useEffect(() => {
  //   const interval = setInterval(refresh, intervalMs)
  //   return () => clearInterval(interval)
  // }, [intervalMs])

  return { loading, refresh }
}
